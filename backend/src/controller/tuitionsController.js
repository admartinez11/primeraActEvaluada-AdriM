const tuitionsController = {}; 
import tuitionsModel from "../models/tuitons.js";

//SELECT
tuitionsController.getTuitions = async (req, res) => {
    const tuitions = await tuitionsModel.find();
    res.json(tuitions);
};

//INSERT
tuitionsController.insertTuitions = async (req, res) => {
    const {student_id, amount, paymentDate, method, status, referenceNumber} = req.body;

    const newTuition = new tuitionsModel({
        student_id, 
        amount, 
        paymentDate, 
        method, 
        status, 
        referenceNumber
    });

    await newTuition.save();
    res.json({message: "Tuition saved"});
};

//DELETE
tuitionsController.deleteTuitions = async (req, res) => {
    await tuitionsModel.findByIdAndDelete(req.params.id);
    res.json ({message: "Tuition deleted"});
};

//UPDATE
tuitionsController.updateTuitions = async (req, res) => {
    const {student_id, amount, paymentDate, method, status, referenceNumber} = req.body;

    await tuitionsModel.findByIdAndUpdate(
        req.params.id,
        {
            student_id,
            amount,
            paymentDate,
            method,
            status,
            referenceNumber
        },
        {new: true},
    );

    res.json({message: "Tuition updated"});
};

export default tuitionsController;