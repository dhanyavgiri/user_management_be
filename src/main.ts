import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import axios from 'axios';
import { UserService } from './modules/users/users.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const userService = app.get(UserService);

  const { total } = await userService.findAll(0, 1);

  if (total === 0) {
    console.log('No users found in database. Fetching from external API to seed database.');

    try {
      const response = await axios.get(`https://dummyjson.com/users?limit=1000`);
      const users = response.data.users;

      await userService.seedUsers(users);
      console.log(`Seeded database with ${users.length} users from external API.`);
    }
    catch (error) {
      console.error('Error fetching users from external API:', error);
    }
  } else {
    console.log(`Database already has ${total} users. Skipping seeding.`);
  }

  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);


}
bootstrap();
