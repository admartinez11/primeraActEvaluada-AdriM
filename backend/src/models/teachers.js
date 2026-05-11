import mongoose, { Schema, model } from "mongoose";

const teachersSchema = new Schema({
    name: {
        type: String,
    },
    lasName: {
        type: String,
    },
    email: {
        type: String,
    },
    password: {
        type: String,
    },
    phone: {
        type: String,
    },
    hireDate: {
        type: Date,
    },
    isVerified: {
        type: Boolean,
    },
    loginAttempts: {
        type: Number,
    },
    timeOut: {
        type: Number,
    }
});

export default model("Teachers", teachersSchema);