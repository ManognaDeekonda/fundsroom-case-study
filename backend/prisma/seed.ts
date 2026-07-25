import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash("password123", 10);

  const users = [
    {
      name: "Admin",
      email: "admin@fundsroom.com",
      role: Role.ADMIN,
    },
    {
      name: "Sales",
      email: "sales@fundsroom.com",
      role: Role.SALES,
    },
    {
      name: "Warehouse",
      email: "warehouse@fundsroom.com",
      role: Role.WAREHOUSE,
    },
    {
      name: "Accounts",
      email: "accounts@fundsroom.com",
      role: Role.ACCOUNTS,
    },
  ];

  for (const user of users) {
    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        ...user,
        password,
      },
    });
  }

  console.log("✅ Users seeded successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });