import userModel from "../Models/userModel";
import nodeMailer from "nodemailer";
import crypto from "crypto"

const forgotPassword = async (req, res) => {
  try {
    const { businessEmail } = req.body;
    if(!businessEmail)
      return res.status(400).json({message:"Please fill the field"})
    const user = userModel.findOne({ businessEmail });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const resetToken=crypto.randomBytes(32).toString("hex")
 
    const resetUrl=`${process.env.BASE_URL}/api/auth/reset-password/${token}`

    const tansporter= nodeMailer.createTransport({
      service:"gmail",
      auth:{
        user:process.env.EMAIL_USER,
        pass:process.env.EMAIL_PASS
      }
    })
    await transporter.sendEmail({
      from:process.env.EMAIL_USER,
      to:user.businessEmail,
      subject:"Reset your password",
      html:`<p>Click to reset:<a href="${resetUrl}">Reset Password</a></p>`
    })
    res.status(200).json({message:"Reset password email sent"})
  }catch(err){
    res.status(500).json({message:"Server error",err})
  }
};

export default forgotPassword;
