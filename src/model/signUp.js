import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userName: { type: String, required: true },
    businessEmail: { type: String, required: true },
    organizationName: { type: String, required: true },
    role: { type: String, required: true },
    noOfEmployees: { type: String, required: true },
    department: { type: String, required: String },
    contactNumber: { type: String, required: true },
    Password: { type: String, required: true },
    companyCode: { type: String },
  },
  { timestamps: true }
);
export default mongoose.model("user", userSchema);
