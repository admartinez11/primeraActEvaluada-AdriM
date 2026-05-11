const studentsController = {}; 
import studentsModel from "../models/students.js";

//SELECT
studentsController.getStudents = async (req, res) => {
    const students = await studentsModel.find();
    res.json(students);
};

//DELETE
studentsController.deleteStudents = async (req, res) => {
    await studentsModel.findByIdAndDelete(req.params.id);
    res.json ({message: "Student deleted"});
};

//UPDATE
studentsController.updateStudents = async (req, res) => {
    const {
        name,
        lastName,
        email,
        password,
        birthdate,
        speciality_id,
        carnet,
        phone,
        isVerified,
        loginAttempts,
        timeOut
    } = req.body;

    await studentsModel.findByIdAndUpdate(
        req.params.id,
        {
            name,
            lastName,
            email,
            password,
            birthdate,
            speciality_id,
            carnet,
            phone,
            isVerified,
            loginAttempts,
            timeOut
        },
        {new: true},
    );

    res.json({message: "Student updated"});
};

export default studentsController;