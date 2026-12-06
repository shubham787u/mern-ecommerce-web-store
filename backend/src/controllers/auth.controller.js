import crypto from "crypto";
import bcrypt from "bcrypt";
import User from "../models/userModel.js";
import { generateToken } from "../utils/jwt.utils.js";
import sendEmail from "../utils/sendEmail.js";

export const register = async (req, res, next) => {
  try {
    const { fullname, email, password, role } = req.validUser;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("User Already Exists");
    }

    // password Hash
    const hashPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      fullname,
      email,
      password: hashPassword,
      role,
    });

    return res.status(201).json({
      success: true,
      message: "User Registered",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password, role } = req.validUser;

    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      const err = new Error("Invalid Email");
      err.status = 400;
      return next(err);
    }

    if (existingUser.role != role) {
      const err = new Error("Invalid Role No such user exist");
      err.status = 400;
      return next(err);
    }

    const isPasswordMatched = await bcrypt.compare(
      password,
      existingUser.password,
    );

    if (!isPasswordMatched) {
      const err = new Error("Invalid Password");
      err.status = 400;
      return next(err);
    }

    const jwtToken = generateToken({
      id: existingUser._id,
      email: existingUser.email,
      role: existingUser.role,
    });

    res.cookie("token", jwtToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "User Loggedin Successfully",
      user: {
        id: existingUser._id,
        fullname: existingUser.fullname,
        email: existingUser.email,
        role: existingUser.role,
      },
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

export const logout = (req, res, next) => {
  try {
    res.clearCookie("token");

    return res.status(200).json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.validUser;
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      const err = new Error("Invalid Email");
      err.status = 400;
      return next(err);
    }

    const otp = crypto.randomInt(100000, 1000000);
    existingUser.otp = otp;
    existingUser.OtpExpiry = Date.now() + 5 * 60 * 1000;
    existingUser.isOtpVerified = false;
    await existingUser.save();

    await sendEmail({
      to: existingUser.email,
      subject: "Password Reset OTP",
      html: `
        <h2>Password Reset</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP expires in 5 minutes.</p>
      `,
    });

    return res.status(200).json({
      success: true,
      message: "Otp has been sent on your registered email",
      otpExpiry: existingUser.OtpExpiry,
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

export const verifyOtp = async (req, res, next) => {
  try {
    const { email, otp } = req.validUser;
    const existingUser = await User.findOne({ email });

    if (!existingUser || !existingUser.otp || !existingUser.OtpExpiry) {
      const err = new Error("Invalid or expired OTP");
      err.status = 400;
      return next(err);
    }

    if (Date.now() > existingUser.OtpExpiry.getTime()) {
      existingUser.otp = null;
      existingUser.OtpExpiry = null;
      await existingUser.save();
      const err = new Error("Otp expired");
      err.status = 400;
      return next(err);
    }

    if (String(existingUser.otp) !== otp) {
      const err = new Error("Invalid Otp");
      err.status = 400;
      return next(err);
    }

    existingUser.otp = null;
    existingUser.OtpExpiry = null;
    existingUser.isOtpVerified = true;
    await existingUser.save();

    return res.status(200).json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const { email, password } = req.validUser;
    const existingUser = await User.findOne({ email });

    if (!existingUser || !existingUser.isOtpVerified) {
      const err = new Error("Please verify otp");
      err.status = 400;
      return next(err);
    }

    existingUser.password = await bcrypt.hash(password, 10);
    existingUser.isOtpVerified = false;
    await existingUser.save();

    return res.status(200).json({
      success: true,
      message: "Password Changed successfully",
    });
  } catch (error) {
    error.status = 400;
    next(error);
  }
};