import nodemailer from "nodemailer";
import crypto from "crypto";
import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import studentsModel from "../models/students.js";
import { config } from "../../config.js";

const registerStudentsController = {};

registerStudentsController.registerStudents = async (req, res) => {
    const { name, lastName, email, password, birthdate, speciality_id, carnet, phone, isVerified, loginAttempts, timeOut } = req.body;

    try{
        const existingStudent = await studentsModel.findOne({ email });
        if (existingStudent) {
            return res.status(400).json({ message: "Student already exists" });
        }

        const passwordHashed = await bcryptjs.hash(password, 10);

        const randomNumber = crypto.randomBytes(3).toString("hex");

        const token = jsonwebtoken.sign(
            {
                name, 
                lastName, 
                email, 
                password: passwordHashed, 
                birthdate, 
                speciality_id, 
                carnet,
                phone,
                isVerified,
                loginAttempts,
                timeOut,
                randomNumber
            },
            config.JWT.SECRET,
            { expiresIn: "15min" }
        );

        res.cookie("RegistrationCookie", token, {maxAge: 15 * 60 * 1000});

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: config.email.user_email,
                pass: config.email.user_password,
            },
        })

        const mailOptions = {
            from: config.email.user_email,
            to: email,
            subject: "Verificación de cuenta",
            text: "Para verificar tu cuenta, por favor usa el siguiente código: " + randomNumber + "expira en 15 minutos"
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.log("error" + error);
                return res.status(500).json({ message: "Error sending email" });
            }
            return res.status(200).json({ message: "Email sent" });
        })

    } catch (error) {
        console.log("error"+ error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

registerStudentsController.verifyCode = async (req, res) => {
    try{
        const {verificationCodeRequest} = req.body;

        const token = req.cookies.RegistrationCookie;

        const decoded = jsonwebtoken.verify(token, config.JWT.SECRET);

        const{
            name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut,
            randomNumber: storedCode
        }= decoded;

        if(verificationCodeRequest !== storedCode ){
            return res.status(400).json({message: "Invalid code"})
        }

        const NewStudent = new studentsModel({
            name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified: true, 
            loginAttempts,
            timeOut
        });

        await NewStudent.save();

        res.clearCookie("RegistrationCookie");

        return res.status(200).json({message: "Student registered"});

    } catch (error) {
        console.log("error"+ error)
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default registerStudentsController;