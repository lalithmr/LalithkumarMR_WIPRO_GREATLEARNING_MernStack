const express = require('express');
const app = express();
const PORT = 4000;
const courseRoutes = require('./routes/courses');
app.use(express.json());
app.get('/', (req, res) => {
  res.json({ message: "Welcome to SkillSphere LMS API" });
});
app.use('/courses', courseRoutes);

app.listen(PORT, () => {
  console.log(`SkillSphere LMS API is running on http://localhost:4000`);
});
