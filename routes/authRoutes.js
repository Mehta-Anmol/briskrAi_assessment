const express = require("express");
const bcrypt = require("bcryptjs");
const db = require("../db");
const { generateToken } = require("../auth");

const router = express.Router();

// Register new user
router.post("/register", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password)
    return res.status(400).json({ error: "Username and password required" });

  const hashedPassword = bcrypt.hashSync(password, 8);
  db.run(
    `INSERT INTO users (username, password) VALUES (?, ?)`,
    [username, hashedPassword],
    function (err) {
      if (err) {
        return res.status(400).json({ error: "Username already exists" });
      }
      res.json({ message: "User registered successfully" });
    }
  );
});

// Login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.get(`SELECT * FROM users WHERE username = ?`, [username], (err, user) => {
    if (err || !user)
      return res.status(400).json({ error: "Invalid username or password" });

    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) return res.status(400).json({ error: "Invalid credentials" });

    const token = generateToken(user);
    res.json({ token });
  });
});

module.exports = router;
