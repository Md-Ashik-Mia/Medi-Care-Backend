import * as fs from 'fs';
import { MongoMemoryServer } from 'mongodb-memory-server';

async function run() {
  console.log('Starting MongoMemoryServer...');
  const mongod = await MongoMemoryServer.create();
  const uri = mongod.getUri();
  console.log('Mongo running at:', uri);
  fs.writeFileSync('mongo-uri.txt', uri);

  // Keep alive
  setInterval(() => {}, 1000);
}
run();
