import mongoose, { Schema, model } from "mongoose";

const tuitionsSchema = new Schema({
    student_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Students",
    },
    amount: {
        type: Number,
    },
    paymentDate: {
        type: Date,
    },
    method: {
        type: String,
    },
    status: {
        type: Boolean,
    },
    referenceNumber: {
        type: String,
    }
});

export default model("Tuitions", tuitionsSchema);