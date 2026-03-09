import express from "express"
const router = express.Router()

import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import db from "../db.js"
import { AuthMiddleware } from "../Middleware/AuthMiddleware.js"

const key = "1234r"

/* =========================
   REGISTER
========================= */
router.post("/register", async (req, res) => {
  let error = {}
  const { name, email, password } = req.body

  // Validation
  Object.keys(req.body).forEach((key) => {
    if (!req.body[key] || req.body[key].length === 0) {
      error[key] = "This Field Is Required"
    }
  })

  if (Object.keys(error).length !== 0) {
    error.color = "red"
    return res.status(400).json(error)
  }

  try {
    // Check if email exists
    const [exists] = await db.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    )

    if (exists.length > 0) {
      return res.status(400).json({
        message: "Email Has Been Taken",
        color: "red",
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Insert user
    await db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    )

    // Fetch inserted user
    const [rows] = await db.query(
      "SELECT id, name, email FROM users WHERE email = ?",
      [email]
    )

    const user = rows[0]

    // Create token
    const token = jwt.sign(
      { id: user.id, email: user.email },
      key,
      { expiresIn: "1d" }
    )

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge:7 * 24 * 60 * 60 * 1000,
    })

    return res.status(201).json({
      message: "Registration successful",
      color: "green",
      token,
      user,
    })

  } catch (err) {
    console.error(err)
    return res.status(500).json({
      message: "An Error Occurred",
      color: "red",
    })
  }
})

/* =========================
   LOGIN (already correct)
========================= */
router.post("/login", async (req, res) => {
  let error = {}
  const { email, password } = req.body

  Object.keys(req.body).forEach((key) => {
    if (!req.body[key] || req.body[key].length === 0) {
      error[key] = "The field is required"
    }
  })

  if (Object.keys(error).length !== 0) {
    error.color = "red"
    return res.status(400).json(error)
  }

  try {
    const [rows] = await db.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    )

    if (rows.length === 0) {
      return res.status(400).json({
        message: "Invalid Email Or Password",
        color: "red",
      })
    }

    const user = rows[0]
    const match = await bcrypt.compare(password, user.password)

    if (!match) {
      return res.status(400).json({
        message: "Invalid Email Or Password",
        color: "red",
      })
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      key,
      { expiresIn: "1d" }
    )

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })

    return res.status(200).json({
      message: "Login Successful",
      color: "green",
      user: {
        name: user.name,
        email: user.email,
      },
    })

  } catch (err) {
    console.error(err)
    return res.status(500).json({
      message: "Something went wrong",
      color: "red",
    })
  }
})

/* =========================
   CHECK AUTH
========================= */
router.get("/checkAuth", AuthMiddleware, async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id,name, email FROM users WHERE email = ?",
      [req.user.email]
    )

    return res.status(200).json({
      user: rows[0],
    })
  } catch (err) {
    console.error(err)
    return res.status(500).json({
      message: "Failed to fetch user",
    })
  }
})

/* =========================
   LOGOUT
========================= */
router.get("/logout", AuthMiddleware, (req, res) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  })

  return res.status(200).json({
    message: "Logged Out Successfully",
    color: "green",
  })
})

export default router
