import express from "express";
import registerTeachersController from "../controller/registerTeachersController.js";

const router = express.Router();

router.route("/")
    .post(registerTeachersController.registerTeachers);

router.route("/verifyCodeEmail")
    .post(registerTeachersController.verifyCode);
    

export default router;