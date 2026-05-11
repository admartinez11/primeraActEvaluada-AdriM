import { Schema, model } from "mongoose";

const specialtiesSchema = new Schema({
    specialtyName: {
        type: String,
    },
    isAvailable: {
        type: Boolean,
    }
});

export default model("Specialties", specialtiesSchema); 