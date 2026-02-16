import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/utils.js";

const VALID_ROLES = ["student", "librarian", "admin"];

export const signup = async (req, res) => {
  const { fullName, username, email, password, role } = req.body;
  try {
    if (!fullName || !username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (role && !VALID_ROLES.includes(role)) {
      return res
        .status(400)
        .json({ message: "Invalid role. Must be student, librarian, or admin" });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(400).json({ message: "Username already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      fullName,
      username,
      email,
      password: hashedPassword,
      ...(role && { role }),
    });

    if (user) {
      generateToken(user._id, res);

      return res.status(201).json({
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
        message: "User created successfully",
      });
    } else {
      return res.status(400).json({ message: "User not created" });
    }
  } catch (error) {
    console.log("Signup error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const login = async (req, res) => {
  const { identifier, password } = req.body;
  try {
    if (!identifier || !password) {
      return res
        .status(400)
        .json({ message: "Email/username and password are required" });
    }

    const user = await User.findOne({
      $or: [{ email: identifier }, { username: identifier }],
    });

    if (user && (await bcrypt.compare(password, user.password))) {
      generateToken(user._id, res);

      return res.status(200).json({
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
        message: "User logged in successfully",
      });
    } else {
      return res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    console.log("Login error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const logout = (req, res) => {
  try {
    res.cookie("token", "", {
      httpOnly: true,
      expires: new Date(0),
    });
    return res.status(200).json({ message: "User logged out successfully" });
  } catch (error) {
    console.log("Logout error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const { profilePic } = req.body;
    const userId = req.user._id;

    if (!profilePic) {
      return res.status(400).json({ message: "Profile pic is required" });
    }

    const user = await User.findById(userId);
    if (user) {
      user.profilePic = profilePic;
      await user.save();
      return res.status(200).json({
        _id: user._id,
        fullName: user.fullName,
        username: user.username,
        email: user.email,
        role: user.role,
        profilePic: user.profilePic,
        message: "Profile updated successfully",
      });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.log("Update profile error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const checkAuth = async (req, res) => {
  try {
    return res.status(200).json(req.user);
  } catch (error) {
    console.error("CheckAuth error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const remove = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.user._id);
    if (user) {
      res.clearCookie("token");
      return res.status(200).json({ message: "User removed successfully" });
    } else {
      return res.status(404).json({ message: "User not found" });
    }
  } catch (error) {
    console.log("Remove error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// GET /api/auth/members — librarian/admin get all members
export const getMembers = async (req, res) => {
  try {
    const { role, search } = req.query;
    const query = {};

    if (role) query.role = role;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { username: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const members = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json(members);
  } catch (error) {
    console.log("getMembers error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
