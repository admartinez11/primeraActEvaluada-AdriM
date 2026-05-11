import mongoose from "mongoose";
import {config} from "./config.js";

mongoose.connect(config.DB_URL);

const connection = mongoose.connection;

connection.on ("open", () => {
    console.log("DB is connected");
})

connection.on ("disconnected", (error) => {
    console.error("DB is disconnected" + error);
})

connection.on ("error", (error) => {
    console.error("Error found " + error);
})