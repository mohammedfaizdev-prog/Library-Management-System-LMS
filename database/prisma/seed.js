const { PrismaClient } = require("../generated/client");

const prisma = new PrismaClient();

async function main() {
  await prisma.role.upsert({
    where: { name: "ADMIN" },
    update: {},
    create: {
      name: "ADMIN",
      description: "System Administrator",
    },
  });

  await prisma.role.upsert({
    where: { name: "LIBRARIAN" },
    update: {},
    create: {
      name: "LIBRARIAN",
      description: "Library Staff",
    },
  });

  console.log("✅ Roles seeded successfully.");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });