import { MongoMemoryServer } from 'mongodb-memory-server';

async function run() {
  console.log('Starting...');
  const mongod = await MongoMemoryServer.create();
  console.log('URI:', mongod.getUri());
  await mongod.stop();
}
run();
