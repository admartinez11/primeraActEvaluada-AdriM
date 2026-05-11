import express from "express";
import subjectsController from "../controller/subjectsController.js";

const router = express.Router();

router.route("/")
    .get(subjectsController.getSubjects)
    .post(subjectsController.insertSubjects);

router.route("/:id")
    .put(subjectsController.updateSubjects)
    .delete(subjectsController.deleteSubjects);

export default router;