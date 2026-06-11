const express = require('express');
const app = express();
const PORT = 4000;
const courseRoutes = require('./routes/courses');
const userRoutes = require('./routes/users');

app.set('view engine', 'ejs');
app.set('views', './views');

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`[${req.method}] ${req.originalUrl} at ${timestamp}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({ message: "Welcome to SkillSphere LMS API" });
});

app.use('/courses', courseRoutes);

app.use('/users', userRoutes);

app.listen(PORT, () => {
  console.log(`SkillSphere LMS API is running on http://localhost:4000`);
});
