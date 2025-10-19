const express = require("express");
const db = require("../db");
const { authenticateToken } = require("../auth");
const { summarizeAndExtract } = require("../AiService");

const router = express.Router();

router.post("/", authenticateToken, async (req, res) => {
  const { title, transcript } = req.body;
  if (!title || !transcript)
    return res.status(400).json({ error: "Missing title or transcript" });

  try {
    const aiResult = await summarizeAndExtract(transcript);

    db.run(
      `INSERT INTO meetings (user_id, title, transcript, summary, action_items)
       VALUES (?, ?, ?, ?, ?)`,
      [req.user.id, title, transcript, aiResult, aiResult],
      function (err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({
          id: this.lastID,
          title,
          summary: aiResult,
          action_items: aiResult,
        });
      }
    );
  } catch (err) {
    res.status(500).json({ error: "AI processing failed" });
  }
});

router.get("/", authenticateToken, (req, res) => {
  db.all(
    `SELECT * FROM meetings WHERE user_id = ? ORDER BY created_at DESC`,
    [req.user.id],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
});

module.exports = router;
