const express = require("express");
const router = express.Router();

router.get("/status", (req, res) => {
  res.json({ ok: true, message: "Tracker active", time: new Date() });
});

module.exports = router;
