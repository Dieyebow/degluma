const { PrismaClient } = require('./src/generated/client');
const prisma = new PrismaClient();

async function main() {
    console.log("Migrating experts from Section to Expert table...");
    try {
        const section = await prisma.section.findFirst({
            where: { name: 'experts' }
        });

        if (!section || !section.content || !section.content.experts) {
            console.log("No experts found in Section 'experts'. Checking 'team' section...");
            // fallback check team
            const teamSection = await prisma.section.findFirst({ where: { name: 'team' } });
            if (teamSection && teamSection.content && teamSection.content.experts) {
                await migrate(teamSection.content.experts);
            } else {
                console.log("No experts found in any section.");
            }
            return;
        }

        await migrate(section.content.experts);

        // Optionally remove experts from section content to clean up
        const { experts, ...cleanContent } = section.content;
        await prisma.section.update({
            where: { id: section.id },
            data: { content: cleanContent }
        });
        console.log("Cleaned up Section content JSON.");

    } catch (err) {
        console.error("Migration failed:", err);
    } finally {
        await prisma.$disconnect();
    }
}

async function migrate(expertsList) {
    console.log(`Found ${expertsList.length} experts to migrate.`);
    for (const expert of expertsList) {
        const existing = await prisma.expert.findFirst({
            where: { title: expert.title }
        });
        if (!existing) {
            await prisma.expert.create({
                data: {
                    title: expert.title,
                    desc: expert.desc || expert.description || '',
                    icon: expert.icon || '',
                    isEnabled: true
                }
            });
            console.log(`-> Created Expert: ${expert.title}`);
        } else {
            console.log(`-> Expert already exists: ${expert.title}`);
        }
    }
}

main();
