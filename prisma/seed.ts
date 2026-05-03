import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database with default users...');

  // Create an Agency first
  const agency = await prisma.agency.create({
    data: {
      agency_name: 'Department of Example',
    },
  });

  // Create HR User
  const hrUser = await prisma.user.upsert({
    where: { username: 'hr_user' },
    update: {},
    create: {
      username: 'hr_user',
      password_hash: 'password123',
      role: 'hr',
      agency_id: agency.id,
    },
  });

  // Create Director User
  const directorUser = await prisma.user.upsert({
    where: { username: 'director_user' },
    update: {},
    create: {
      username: 'director_user',
      password_hash: 'password123',
      role: 'director',
      agency_id: agency.id,
    },
  });

  console.log('Seed successful!');
  console.log('HR User:', hrUser.username, hrUser.role);
  console.log('Director User:', directorUser.username, directorUser.role);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
