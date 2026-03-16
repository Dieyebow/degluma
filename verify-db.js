const { PrismaClient } = require('./backend/src/generated/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Checking remote database sections...");
    try {
        const sections = await prisma.section.findMany({
            where: { page: 'home' },
            orderBy: { order: 'asc' }
        });

        console.log(`Found ${sections.length} sections in database.\n`);

        sections.forEach(s => {
            console.log(`[Order: ${s.order}] - Name: ${s.name} (Type: ${s.type})`);
            if (s.name === 'team' || s.name === 'services') {
               console.log(`   -> Details:`, JSON.stringify(s.content, null, 2).substring(0, 200) + "...");
            } else {
               console.log(`   -> Title:`, s.content.title);
            }
        });

    } catch (err) {
        console.error("Verification failed:", err);
    } finally {
        await prisma.$disconnect();
    }
}

main();
