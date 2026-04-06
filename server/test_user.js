require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function test() {
  try {
    const mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
    console.log('✅ User model keys:', Object.keys(User));
    console.log('✅ User.create type:', typeof User.create);

    const u = await User.create({
      name: 'Test',
      email: 'test@example.com',
      password: 'testpassword123',
      phone: '1234567890',
      college: 'Test College'
    });
    console.log('✅ User created:', u.name);
    process.exit(0);
  } catch (err) {
    console.error('❌ User creation failed:', err);
    process.exit(1);
  }
}

test();
