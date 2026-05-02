import mongoose from "mongoose";

export const connectDB = async () => {
    await mongoose.connect('mongodb://localhost:27017/universityDB')
    .then(()=>console.log('MongoDB connected'))
    .catch(err => console.log(`Unable to connect: ${err}`))
};
