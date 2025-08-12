import jwt from "jsonwebtoken";
import User from "../Models/userModel";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";

const register = async (req, res) => {
  const {
    name,
    businessEmail,
    organizationName,
    role,
    noOfEmployees,
    department,
    contactNumber,
    password,
  } = req.body;

  if (
    !name ||
    !businessEmail ||
    !organizationName ||
    !role ||
    !noOfEmployees ||
    !department ||
    !contactNumber ||
    !password
  ) {
    return res.status(400).json({ message: "Please fill all the fields" });
  }
  const existing = await User.findOne({ businessEmail });

  if (existing) {
    res.status(400).json({ message: "Email already exist" });
  }
  const hashed = await bcrypt.hash(password, 10);
  const verificationToken = crypto.randomBytes(32).toString("hex");
  const user = await User.create({
    name,
    businessEmail,
    organizationName,
    role,
    department,
    noOfEmployees,
    contactNumber,
    password: hashed,
    verificationToken,
  });
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: businessEmail,
    subject: "verify your email",
    html: `<a href=${process.env.CLIENT_URL}/verify-email/${verificationToken}>Click to verify</a>`,
  };
  transporter.sendMail(mailOptions, (err, info) => {
    if (err) {
      return res.status(500).json({ error: "Email sending failed",err});
    }
    res.status(201).json({ message: "User registered. Verification sent to mail" });
  });
};
export default register;
