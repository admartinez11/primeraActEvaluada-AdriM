import express from "express";
import cors from "cors";
import specialtyRoutes from "./src/routes/specialties.js";
import studentRoutes from "./src/routes/students.js";
import registerStudentRoute from "./src/routes/registerStudents.js";
import tuitionRoute from "./src/routes/tuitions.js";
import teacherRoute from "./src/routes/teachers.js";
import registerTeacherRoute from "./src/routes/registerTeachers.js";
import subjectRoute from "./src/routes/subjects.js";
import loginStudentRoute from "./src/routes/loginStudents.js";
import loginTeacherRoute from "./src/routes/loginTeachers.js";
import logoutRoute from "./src/routes/logout.js";
import studentRecoveryPassword from "./src/routes/studentsRecoveryPassword.js";
import teacherRecoveryPassword from "./src/routes/teachersRecoveryPassword.js";

import cookieParser from "cookie-parser";


const app = express();

app.use(
    cors({
        origin: ["http://localhost:5173", "http://localhost:5174"],
        credentials: true, 
    })
);

app.use(cookieParser());
app.use(express.json());

app.use("/api/specialties", specialtyRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/registerStudents", registerStudentRoute);
app.use("/api/tuitions", tuitionRoute);
app.use("/api/teachers", teacherRoute);
app.use("/api/registerTeachers", registerTeacherRoute);
app.use("/api/subjects", subjectRoute);
app.use("/api/login", loginStudentRoute);
app.use("/api/loginTeachers", loginTeacherRoute);
app.use("/api/logout", logoutRoute);
app.use("/api/studentsRecoveryPassword", studentRecoveryPassword);
app.use("/api/teachersRecoveryPassword", teacherRecoveryPassword);

export default app;