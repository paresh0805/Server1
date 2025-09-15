const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000; // you can change this

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy users (for testing)
const users = [
  { email: "test@example.com", password: "123456" },
  { phone: "9876543210", password: "123456" },
];

// POST /login route
app.post("/login", (req, res) => {
  const { email, phone, password } = req.body;

  // Check email login
  if (email) {
    const user = users.find((u) => u.email === email && u.password === password);
    if (user) {
      return res.json({ success: true, message: "Login successful", token: "fake-jwt-token" });
    }
  }

  // Check phone login
  if (phone) {
    const user = users.find((u) => u.phone === phone && u.password === password);
    if (user) {
      return res.json({ success: true, message: "Login successful", token: "fake-jwt-token" });
    }
  }

  return res.status(401).json({ success: false, message: "Invalid credentials" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
