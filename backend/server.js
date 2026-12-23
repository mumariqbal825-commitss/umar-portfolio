
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const nodemailer = require("nodemailer");
require("dotenv").config();

const db = require("./db");

const app = express();
// Rate Limiting for Contact Form
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: "Too many requests. Please try again after 15 minutes."
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Security: CORS Configuration
const allowedOrigins = [
  "http://localhost:5173",
  "https://umardev.com",
  "https://www.umardev.com"
];

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json({ limit: "10kb" }));

// SMTP Configuration
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Home route
app.get("/", (req, res) => {
  res.send("Portfolio Backend API is running!");
});

// Database test
if (process.env.NODE_ENV !== "production") {
  app.get("/test-db", async (req, res) => {
    try {
      const [result] = await db.query("SELECT 1 AS connected");

      res.json({
        success: true,
        message: "MySQL Database Connected Successfully!",
        result,
      });
    } catch (error) {
      console.error("Database error:", error.message);

      res.status(500).json({
        success: false,
        message: "Database connection failed",
      });
    }
  });
}

// Contact Form API
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message, website } = req.body;
    // Honeypot Spam Protection
    if (website) {
      return res.status(400).json({
        success: false,
        message: "Spam submission detected."
      });
    }
    // Validate required fields
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof subject !== "string" ||
      typeof message !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanSubject = subject.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    if (
      cleanName.length > 100 ||
      cleanEmail.length > 150 ||
      cleanSubject.length > 200 ||
      cleanMessage.length > 10000
    ) {
      return res.status(400).json({
        success: false,
        message: "One or more fields are too long.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    // Save message in database first
    const sql = `
      INSERT INTO contact_messages
      (name, email, subject, message)
      VALUES (?, ?, ?, ?)
    `;

    const values = [
      cleanName,
      cleanEmail,
      cleanSubject,
      cleanMessage,
    ];

    const [result] = await db.execute(sql, values);

    console.log("Message saved in database:", result.insertId);

    // Send email notification
    let emailSent = false;

    try {
      await transporter.sendMail({
        from: `"Portfolio Contact Form" <${process.env.SMTP_USER}>`,
        to: process.env.RECEIVER_EMAIL,
        replyTo: cleanEmail,
        subject: `New Portfolio Message: ${cleanSubject}`,
        text: `
You have received a new message through your portfolio website.

Name: ${cleanName}

Email: ${cleanEmail}

Subject: ${cleanSubject}

Message:
${cleanMessage}

--------------------------------
Portfolio Contact Form
        `,
      });

      emailSent = true;
      console.log("Notification email sent successfully!");

    } catch (emailError) {
      console.error("Email sending failed:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      message: "Your message has been received successfully!",
      emailSent,
      id: result.insertId,
    });

  } catch (error) {
    console.error("Contact form error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again later.",
    });
  }
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
