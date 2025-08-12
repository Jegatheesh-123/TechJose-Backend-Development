import mongoose from "mongoose";

const connectDB = () => {
  mongoose
    .connect(process.env.DB_URL)
    .then(() => {
      console.log("Database Connected");
    })
    .catch((error) => {
      console.log(error.message);
    });
};
export default connectDB;
