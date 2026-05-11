import express from "express";
import registerStudentsController from "../controller/registerStudentsController.js";

const router = express.Router();

router.route("/")
    .post(registerStudentsController.registerStudents);

router.route("/verifyCodeEmail")
    .post(registerStudentsController.verifyCode);
    

export default router;