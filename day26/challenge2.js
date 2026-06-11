require('dotenv').config();
const mongoose = require('mongoose');

// Challenge 2 (Average): MongoDB Integration
// Retrieve user and enrollment data using Mongoose

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/skillsphere';

mongoose.connect(uri)
  .then(async () => {
    console.log('Connected to MongoDB.');

    // Define User Schema
    const userSchema = new mongoose.Schema({
      name: String,
      email: String
    });
    const User = mongoose.model('User', userSchema);

    // Define Enrollment Schema
    const enrollmentSchema = new mongoose.Schema({
      user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      course_id: String,
      enrollment_date: { type: Date, default: Date.now }
    });
    const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

    // Clear previous data for a clean run
    await User.deleteMany({});
    await Enrollment.deleteMany({});

    // Seed some data for demonstration
    const user = await User.create({ name: 'Alice Smith', email: 'alice@example.com' });
    await Enrollment.create({ user_id: user._id, course_id: 'CS101' });
    await Enrollment.create({ user_id: user._id, course_id: 'MATH201' });

    // Fetch and display enrollment details with User populated
    const enrollments = await Enrollment.find().populate('user_id');
    console.log('\n--- Enrollment Details ---');
    enrollments.forEach(enrollment => {
      console.log(`User: ${enrollment.user_id.name} (${enrollment.user_id.email})`);
      console.log(`Course ID: ${enrollment.course_id}`);
      console.log(`Enrolled On: ${enrollment.enrollment_date}`);
      console.log('--------------------------');
    });

    mongoose.disconnect();
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    console.log('Make sure MongoDB is running locally or check your MONGO_URI.');
  });
