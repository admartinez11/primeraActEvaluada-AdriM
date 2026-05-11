import express from "express";
import teachersRecoveryPasswordController from "../controller/teachersRecoveryPasswordController.js";

const router = express.Router();

router.route("/requestCode")
    .post(teachersRecoveryPasswordController.requestCode);

router.route("/verifyCode")
    .post(teachersRecoveryPasswordController.verifyCode);
    
router.route("/newPassword")
    .post(teachersRecoveryPasswordController.newPassword);

export default router;