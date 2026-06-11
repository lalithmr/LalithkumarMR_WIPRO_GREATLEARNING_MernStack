const express = require('express');
const router = express.Router();

const courses = [
  { id: 1, name: "MERN Stack development", duration: "6 weeks" },
  { id: 2, name: "Data Science with Python", duration: "8 weeks" },
  { id: 3, name: "UI/UX Design", duration: "4 weeks" }
];

router.get('/', (req, res) => {
  res.render('courses', { courses: courses });
});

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
