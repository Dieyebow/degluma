const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  try {
    const sections = await prisma.section.findMany({
      where: { page: 'home' },
    });
    console.log("Success! Found sections:", sections.length);
    console.log("First section content type:", typeof sections[0].content);
    console.log("First section content:", sections[0].content);
  } catch (err) {
    console.error("Error fetching:", err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
