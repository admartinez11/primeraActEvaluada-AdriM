import express from "express";
import studentsRecoveryPasswordController from "../controller/studentsRecoveryPasswordController.js";

const router = express.Router();

router.route("/requestCode")
    .post(studentsRecoveryPasswordController.requestCode);

router.route("/verifyCode")
    .post(studentsRecoveryPasswordController.verifyCode);
    
router.route("/newPassword")
    .post(studentsRecoveryPasswordController.newPassword);

export default router;