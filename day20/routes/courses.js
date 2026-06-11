const express = require('express');
const router = express.Router();

const validateCourseId = (req, res, next) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id)) {
    return res.status(400).json({ error: "Invalid course ID" });
  }

  next();
};

router.get('/:id', validateCourseId, (req, res) => {
  const { id } = req.params;

  res.json({
    id: id,
    name: "MERN Stack development",
    duration: "6 weeks"
  });
});

module.exports = router;
