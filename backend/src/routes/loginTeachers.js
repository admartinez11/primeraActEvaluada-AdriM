import express from "express";
import loginTeachersController from "../controller/loginTeachersController.js";

const router = express.Router();

router.route("/")
    .post(loginTeachersController.login);

export default router;