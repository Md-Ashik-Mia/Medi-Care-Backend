const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

// MongoDB connection
const MONGODB_URI = 'mongodb://localhost:27017/hospital-sys';

// User Schema (simplified for seeding)
const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  fullName: { type: String, required: true },
  role: { type: String, enum: ['patient', 'doctor', 'admin'], required: true },
  __t: String,
  specialization: String,
  experience: Number,
  availableSlots: [String],
  medicalHistory: String,
  appointments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Appointment' }],
});

const User = mongoose.model('User', userSchema);

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing users (optional - comment out if you want to keep existing data)
    await User.deleteMany({});
    console.log('🗑️  Cleared existing users');

    // Hash passwords
    const patientPassword = await bcrypt.hash('patient123', 10);
    const doctorPassword = await bcrypt.hash('doctor123', 10);

    // Create test patient
    const patient = new User({
      email: 'patient@test.com',
      password: patientPassword,
      fullName: 'John Patient',
      role: 'patient',
      __t: 'Patient',
      medicalHistory: 'No major health issues',
      appointments: [],
    });

    // Create test doctor
    const doctor = new User({
      email: 'doctor@test.com',
      password: doctorPassword,
      fullName: 'Dr. Sarah Smith',
      role: 'doctor',
      __t: 'Doctor',
      specialization: 'Cardiologist',
      experience: 10,
      availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00'],
      appointments: [],
    });

    // Save to database
    await patient.save();
    await doctor.save();

    console.log('✅ Test users created successfully!');
    console.log('\n📋 Login Credentials:');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Patient Account:');
    console.log('  Email: patient@test.com');
    console.log('  Password: patient123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Doctor Account:');
    console.log('  Email: doctor@test.com');
    console.log('  Password: doctor123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    // Close connection
    await mongoose.connection.close();
    console.log('✅ Database connection closed');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
