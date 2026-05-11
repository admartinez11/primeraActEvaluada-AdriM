import express from "express";
import specialtiesController from "../controller/specialtiesController.js";

const router = express.Router();

router.route("/")
    .get(specialtiesController.getSpecialties)
    .post(specialtiesController.insertSpecialties);

router.route("/:id")
    .put(specialtiesController.updateSpecialties)
    .delete(specialtiesController.deleteSpecialties);

export default router;