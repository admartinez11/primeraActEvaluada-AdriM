const specialtiesController = {}; 
import specialtiesModel from "../models/specialties.js";

//SELECT
specialtiesController.getSpecialties = async (req, res) => {
    const specialties = await specialtiesModel.find();
    res.json(specialties);
};

//INSERT
specialtiesController.insertSpecialties = async (req, res) => {
    const {specialtyName, isAvailable} = req.body;

    const newSpecialty = new specialtiesModel({
        specialtyName,
        isAvailable
    });

    await newSpecialty.save();
    res.json({message: "Specialty saved"});
};

//DELETE
specialtiesController.deleteSpecialties = async (req, res) => {
    await specialtiesModel.findByIdAndDelete(req.params.id);
    res.json ({message: "Specialty deleted"});
};

//UPDATE
specialtiesController.updateSpecialties = async (req, res) => {
    const {specialtyName, isAvailable} = req.body;

    await specialtiesModel.findByIdAndUpdate(
        req.params.id,
        {
            specialtyName,
            isAvailable
        },
        {new: true},
    );

    res.json({message: "Specialty updated"});
};

export default specialtiesController;