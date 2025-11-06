import { DataSource } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';

export async function seedUsers(dataSource: DataSource): Promise<void> {
  const userRepository = dataSource.getRepository(User);

  const existingUsers = await userRepository.count();
  if (existingUsers > 0) {
    console.log('Users already exist, skipping seed...');
    return;
  }

  const users = [
    {
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'password123', // In production, hash this!
      isActive: true,
    },
    {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123', // In production, hash this!
      isActive: true,
    },
  ];

  await userRepository.save(users);
  console.log('Users seeded successfully!');
}
