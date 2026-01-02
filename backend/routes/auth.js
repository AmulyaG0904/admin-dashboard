const express = require("express");
const router = express.Router();

router.post("/login", (req, res) => {
  res.json({ msg: "Login route working" });
});

module.exports = router;
