require('dotenv').config();
const { Sequelize, DataTypes } = require('sequelize');

// Challenge 3 (Difficult): Sequelize ORM
// One-to-Many: Instructor -> Courses

// We are using SQLite in-memory for this example to make it run out of the box.
// In a real application, you'd use your MySQL database credentials:
// const sequelize = new Sequelize(process.env.MYSQL_DATABASE, process.env.MYSQL_USER, process.env.MYSQL_PASSWORD, {
//   host: process.env.MYSQL_HOST,
//   dialect: 'mysql'
// });

const sequelize = new Sequelize('sqlite::memory:', { logging: false }); 

const Instructor = sequelize.define('Instructor', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true }
});

const Course = sequelize.define('Course', {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT }
});

// Implement relationships: One-to-Many (Instructor -> Courses)
Instructor.hasMany(Course, { foreignKey: 'instructorId' });
Course.belongsTo(Instructor, { foreignKey: 'instructorId' });

async function run() {
  try {
    await sequelize.authenticate();
    console.log('Sequelize connected successfully.');

    // Sync models (creates tables)
    await sequelize.sync({ force: true });

    // Create an instructor
    const instructor = await Instructor.create({ 
      name: 'Dr. John Doe', 
      email: 'john.doe@university.edu' 
    });

    // Create courses for the instructor
    await Course.bulkCreate([
      { title: 'Introduction to Web Development', description: 'HTML, CSS, JS basics', instructorId: instructor.id },
      { title: 'Advanced Backend Engineering', description: 'Node.js, Express, databases', instructorId: instructor.id },
      { title: 'Database Design', description: 'SQL and NoSQL paradigms', instructorId: instructor.id }
    ]);

    // Expected Outcome: Query retrieves all courses by an instructor
    const instructorWithCourses = await Instructor.findOne({
      where: { name: 'Dr. John Doe' },
      include: Course
    });

    console.log(`\nCourses taught by ${instructorWithCourses.name}:`);
    instructorWithCourses.Courses.forEach(course => {
      console.log(`- [${course.title}] : ${course.description}`);
    });

  } catch (error) {
    console.error('Unable to connect to the database or execute query:', error);
  } finally {
    await sequelize.close();
  }
}

run();
