import * as fs from 'fs';
import mongoose from 'mongoose';

async function run() {
  const uri = fs.readFileSync('mongo-uri.txt', 'utf8').trim();
  console.log('Connecting to:', uri);
  try {
    await mongoose.connect(uri);
    console.log('Connected!');
    await mongoose.disconnect();
  } catch (e) {
    console.error('Error:', e);
  }
}
run();
