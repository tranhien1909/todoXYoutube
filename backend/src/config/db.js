import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING);
        console.log("Connect CSDL success!");
    } catch (error) {
        console.error("Error connect CSDL!", error);
        process.exit(1) // exit with error = 1, exit with success = 0
    }
};