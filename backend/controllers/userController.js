import User from "../models/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { registerUserSchema, loginUserSchema } from "../validators/userValidator.js";

// ---------------------Register user---------------------------
export const registerUser = async (req, res, next) => {
  try {
    const { error } = registerUserSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { name, email, password, contactNumber, shippingAddress, isAdmin } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      contactNumber,
      shippingAddress,
      isAdmin,
    });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" ,newUser});
  } catch (err) {
    next(err);
  }
};

//--------------------- Admin login--------------------------
export const loginUser = async (req, res, next) => {
  try {
    const { error } = loginUserSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

    //-------------------- Only allow admins-------------------
    if (!user.isAdmin) return res.status(403).json({ message: "Access denied" });

    const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ message: "Login successful", token });
  } catch (err) {
    next(err);
  }
};
