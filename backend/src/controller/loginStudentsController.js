import nodemailer from "nodemailer";
import crypto from "crypto";
import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import studentsModel from "../models/students.js";
import studentsController from "../controller/studentsController.js";
import { config } from "../../config.js";

const loginStudentsController = {};

loginStudentsController.login = async (req, res) => {
    const {email, password} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    try{
        const studentFound = await studentsModel.findOne({ email });

        if (!studentFound) {
            return res.status(400).json({ message: "Student not found" });
        }

        if(studentFound.timeOut && studentFound.timeOut > Date.now()){
            return res.status(403).json({ message: "Account locked" });
        }

        const isMatch = await bcryptjs.compare(password, studentFound.password);

        if (!isMatch) {
            studentFound.loginAttempts = (studentFound.loginAttempts || 0) + 1;

            if (studentFound.loginAttempts >= 5) {
                studentFound.timeOut = Date.now() + 5 * 60 * 1000; 
                studentFound.loginAttempts = 0;

                await studentFound.save();
                return res.status(403).json({ message: "Account locked, for multiple failed attempts" });
            }

            await studentFound.save();

            return res.status(400).json({ message: "Credenciales incorrectas" });
        }

        studentFound.loginAttempts = 0;
        studentFound.timeOut = null;
        
        const token = jsonwebtoken.sign(
            {id: studentFound._id, userType: "Student"},
            config.JWT.SECRET,
            { expiresIn: "30d" }
        );

        res.cookie("authCookie", token)

        return res.status(200).json({ message: "Login successful", token });
    } catch (error) {
        console.error("error" + error);
        return res.status(500).json({ message: "Internal serve error" });
    }
};

export default loginStudentsController;