import express from "express";
import tuitionsController from "../controller/tuitionsController.js";

const router = express.Router();

router.route("/")
    .get(tuitionsController.getTuitions)
    .post(tuitionsController.insertTuitions);

router.route("/:id")
    .put(tuitionsController.updateTuitions)
    .delete(tuitionsController.deleteTuitions);

export default router;