
import { Router, Request, Response } from "express";
import bcrypt from "bcryptjs";
import { randomUUID } from "crypto";
import type { User } from "../types/user";
import jwt from "jsonwebtoken";

const router = Router();

// Temporary in-memory user storage
const users: User[] = [];

// Request body types
type SignupBody = {
  name: string;
  email: string;
  password: string;
};

type LoginBody = {
  email: string;
  password: string;
};

// ================= SIGNUP API =================

router.post(
  "/signup",
  async (req: Request<never, unknown, SignupBody>, res: Response) => {
    try {
      const { name, email, password } = req.body;

      // Check for empty fields
      if (!name?.trim() || !email?.trim() || !password) {
        return res.status(400).json({
          message: "All fields are required.",
        });
      }

      // Validate password length
      if (password.length < 8) {
        return res.status(400).json({
          message: "Password must be at least 8 characters long.",
        });
      }

      // Normalize email
      const normalizedEmail = email.trim().toLowerCase();

      // Check for existing user
      const existingUser = users.find(
        (user) => user.email === normalizedEmail
      );

      if (existingUser) {
        return res.status(409).json({
          message: "An account with this email already exists.",
        });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create new user
      const newUser: User = {
        id: randomUUID(),
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword,
      };

      users.push(newUser);

      return res.status(201).json({
        message: "Account created successfully!",
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
        },
      });
    } catch {
      return res.status(500).json({
        message: "Something went wrong during signup.",
      });
    }
  }
);

// ================= LOGIN API =================

router.post(
  "/login",
  async (req: Request<never, unknown, LoginBody>, res: Response) => {
    try {
      const { email, password } = req.body;

      // Check for empty fields
      if (!email?.trim() || !password) {
        return res.status(400).json({
          message: "Email and password are required.",
        });
      }

      // Normalize email
      const normalizedEmail = email.trim().toLowerCase();

      // Find user
      const user = users.find(
        (user) => user.email === normalizedEmail
      );

      if (!user) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Compare entered password with hashed password
      const isPasswordValid = await bcrypt.compare(
        password,
        user.password
      );

      if (!isPasswordValid) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Get JWT secret
      const jwtSecret = process.env.JWT_SECRET;

      if (!jwtSecret) {
        return res.status(500).json({
          message: "Authentication configuration error.",
        });
      }

      // Generate JWT token
      const token = jwt.sign(
        {
          id: user.id,
          email: user.email,
        },
        jwtSecret,
        { expiresIn: "1d" }
      );

      return res.status(200).json({
        message: "Login successful!",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    } catch {
      return res.status(500).json({
        message: "Something went wrong during login.",
      });
    }
  }
);

export default router;
