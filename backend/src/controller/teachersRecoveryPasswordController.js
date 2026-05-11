import nodemailer from "nodemailer";
import crypto from "crypto";
import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import teachersModel from "../models/teachers.js";
import { config } from "../../config.js";
import { trusted } from "mongoose";

const teachersRecoveryPasswordController = {};

teachersRecoveryPasswordController.requestCode = async (req, res) => {
    try{
        const { email } = req.body;

        const userFound = await teachersModel.findOne({ email });

        if (!userFound) {
            return res.status(404).json({ message: "User not found" });
        }

        const randomCode = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            
            {email, randomCode, userType: "Teacher", verified: false},

            config.JWT.SECRET,

            {expiresIn: "15m"},
        );

        res.cookie("recoveryCookie", token, {maxAge: 15 * 60 * 1000}); 

        const transporter = nodemailer.createTransport({
            service: "gmail",
            "auth": {
                user: config.email.user_email,
                pass: config.email.user_password,
            }
        });

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject:"Código de recuperación de contra",
            body: "El código expira en 15min",
            html: HTMLRecoveryEmail(randomCode),
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if(error){
                console.error("Error", error);
                return res.status(500).json({message: "Recovery code sent"});
            }
        });

        return res.status(200).json({message: "Recovery code sent"});

    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({ message: "Internal server error" });  
    }
};

teachersRecoveryPasswordController.verifyCode = async (req, res) => {
    try{
        const {code} = req.body;

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.SECRET);

        if(code !== decoded.randomCode){
            return res.status(400).json({message: "Invalid code"});
        }

        const newToken = jsonwebtoken.sign(
            {email: decoded.email, userType: "Teacher", verified},
            config.JWT.SECRET,
            {expiresIn: "15min"}
        );

        res.cookie("recoveryCookie", newToken, {maxAge: 15 * 60 * 1000});

        return res.status(200).json({message: "Code verified succesfully"});

    }catch(error){
        console.error("error" + error);
        return res.status(500).json({message: "Internal serve error"});
    }
};

teachersRecoveryPasswordController.newPassword = async(req, res) =>{
    try{
        const {newPassword, confirmNewPassword} = req.body;

        if(newPassword !== confirmNewPassword){
            return res.status(400).json({message: "Password doesn't match"})
        }

        const token = req.cookies.recoveryCookie;
        const decoded = jsonwebtoken.verify(token, config.JWT.SECRET);

        if(!decoded.verified){
            return res.status(400).json({message: "Code not verified"})
        }

        const PasswordHash = await bcryptjs.hash(newPassword, 10);

        await teachersModel.findOneAndUpdate(
            {email: decoded.email}, 
            {password: PasswordHash},
            {new: true}, 
        );

        res.ClearCookie("recoveryCookie");
        return res.status(200).json({message: "Password updated"})
        
    }catch(error){
        console.log("error" + error);
        return res.status(500).json({message: "Internal serve error"});
    }
};

export default teachersRecoveryPasswordController;