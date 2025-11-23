import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import * as fs from 'fs';
async function bootstrap() {
  fs.writeFileSync('startup.log', 'Starting...\n');
  console.log('Creating Nest App...');
  try {
    const app = await NestFactory.create(AppModule);
    fs.appendFileSync('startup.log', 'App created. Enabling CORS...\n');
    console.log('App created. Enabling CORS...');
    app.enableCors();
    fs.appendFileSync('startup.log', 'Listening on port 4000...\n');
    console.log('Listening on port 4000...');
    await app.listen(4000);
    fs.appendFileSync('startup.log', 'Server started!\n');
    console.log('Server started!');
  } catch (err) {
    fs.appendFileSync('startup.log', `Error: ${err}\n`);
    console.error('Error starting server:', err);
  }
}
bootstrap();
