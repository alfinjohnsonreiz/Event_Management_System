import { Request, Response } from "express";
import { User } from "../entity/User";
import {
  serviceCreateNewUser,
  serviceFindUserByEmail,
} from "../services/userServices";
import bcrypt from "bcrypt";
import { generateAccessToken } from "../utils/token";

// TODO Register
export const registerUser = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields are required." });
    }
    // checking already there
    const existingUser = await serviceFindUserByEmail(email);
    if (existingUser)
      return res.status(409).json({ msg: "User Already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = serviceCreateNewUser(name, email, hashedPassword);
    await newUser.save();
    return res.status(201).json({ msg: `User created ${name}` });
  } catch (error) {
    console.log("Error in controller", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

// TODO Login
export const loginUser = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    // Check if fields are present
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required." });
    }

    //find user by email
    const userExits = await serviceFindUserByEmail(email);
    if (!userExits) {
      return res.status(400).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, userExits.password);
    if (!isMatch) {
      return res.status(401).json({ msg: "Invalid credentials" });
    }
    const token = generateAccessToken({
      uid: userExits.uid,
      name: userExits.name,
      email: userExits.email,
    });
    return res.status(201).json({
      msg: "Login success",
      token: token,
      name: userExits.name,
      email: userExits.email,
    });
  } catch (error) {
    console.log("Error in controller", error);
  }
};
