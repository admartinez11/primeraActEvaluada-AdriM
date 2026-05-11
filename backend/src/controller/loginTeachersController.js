import nodemailer from "nodemailer";
import crypto from "crypto";
import bcryptjs from "bcryptjs";
import jsonwebtoken from "jsonwebtoken";
import teachersModels from "../models/teachers.js";
import teachersController from "../controller/teachersController.js";
import { config } from "../../config.js";

const loginTeachersController = {};

loginTeachersController.login = async (req, res) => {
    const {email, password} = req.body;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    try{
        const teacherFound = await teachersController.findOne({ email });

        if (!teacherFound) {
            return res.status(400).json({ message: "Teacher not found" });
        }

        if(teacherFound.timeOut && teacherFound.timeOut > Date.now()){
            return res.status(403).json({ message: "Account locked" });
        }

        const isMatch = await bcryptjs.compare(password, teacherFound.password);

        if (!isMatch) {
            teacherFound.loginAttempts = (teacherFound.loginAttempts || 0) + 1;

            if (teacherFound.loginAttempts >= 5) {
                teacherFound.timeOut = Date.now() + 5 * 60 * 1000; 
                teacherFound.loginAttempts = 0;

                await teacherFound.save();
                return res.status(403).json({ message: "Account locked, for multiple failed attempts" });
            }

            await teacherFound.save();

            return res.status(400).json({ message: "Credenciales incorrectas" });
        }

        teacherFound.loginAttempts = 0;
        teacherFound.timeOut = null;
        
        const token = jsonwebtoken.sign(
            {id: teacherFound._id, userType: "Teacher"},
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

export default loginTeachersController;