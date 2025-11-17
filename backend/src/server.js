import express from 'express';
import taskRouter from './routers/taskRouter.js';
import { connectDB } from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

connectDB();

app.use("/api/tasks", taskRouter);

app.listen(5001, () => {
    console.log("server start port 5001");
});

