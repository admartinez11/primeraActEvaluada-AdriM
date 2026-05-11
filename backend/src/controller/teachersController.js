const teachersController = {}; 
import teachersModel from "../models/teachers.js";

//SELECT
teachersController.getTeachers = async (req, res) => {
    const teachers = await teachersModel.find();
    res.json(teachers);
};

//DELETE
teachersController.deleteTeachers = async (req, res) => {
    await teachersModel.findByIdAndDelete(req.params.id);
    res.json ({message: "Teacher deleted"});
};

//UPDATE
teachersController.updateTeachers = async (req, res) => {
    const {
        name,
        lastName,
        email,
        password,
        phone,
        hireDate,
        isActive,
        isVerified,
        loginAttempts,
        timeOut
    } = req.body;

    await teachersModel.findByIdAndUpdate(
        req.params.id,
        {
            name,
            lastName,
            email,
            password,
            phone,
            hireDate,
            isActive,
            isVerified,
            loginAttempts,
            timeOut
        },
        {new: true},
    );

    res.json({message: "Teacher updated"});
};

export default teachersController;