import mongoose, { Schema, model } from "mongoose";

const subjectsSchema = new Schema({
    subjectName: {
        type: String,
    },
    teacher_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Teachers",
    },
    isAvailable: {
        type: Boolean,
    }
});

export default model("Subjects", subjectsSchema);