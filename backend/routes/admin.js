const express = require("express");
const auth = require("../middleware/auth");

const router = express.Router();

router.get("/stats", (req, res) => {
  res.json({ msg: "Admin stats working" });
});


module.exports = router;
