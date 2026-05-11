const subjectsController = {}; 
import subjectsModel from "../models/subject.js";

//SELECT
subjectsController.getSubjects = async (req, res) => {
    const subjects = await subjectsModel.find();
    res.json(subjects);
};

//INSERT
subjectsController.insertSubjects = async (req, res) => {
    const {subjectName, teacher_id, isAvailable} = req.body;

    const newSubject = new subjectsModel({
        subjectName, 
        teacher_id, 
        isAvailable
    });

    await newSubject.save();
    res.json({message: "Subject saved"});
};

//DELETE
subjectsController.deleteSubjects = async (req, res) => {
    await subjectsModel.findByIdAndDelete(req.params.id);
    res.json ({message: "Subject deleted"});
};

//UPDATE
subjectsController.updateSubjects = async (req, res) => {
    const {subjectName, teacher_id, isAvailable} = req.body;

    await subjectsModel.findByIdAndUpdate(
        req.params.id,
        {
            subjectName, 
            teacher_id, 
            isAvailable
        },
        {new: true},
    );

    res.json({message: "Subject updated"});
};

export default subjectsController;