
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors({
  origin: [
    "https://nexa-login-system.vercel.app",
    "https://nexa-login-system-lk2ut60dp-jeyapriya3377-9997.vercel.app"
  ]
}));

app.use(express.json());

// Mock credentials
const MOCK_USER = {
  email: "test@example.com",
  password: "test@123"
};

// Login API
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: "Email and password are required"
    });
  }

  if (
    email === MOCK_USER.email &&
    password === MOCK_USER.password
  ) {
    return res.status(200).json({
      success: true,
      message: "Login successful"
    });
  }

  return res.status(401).json({
    success: false,
    message: "Invalid email or password"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
