const { PrismaClient } = require('./generated/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // 1. Create Admin User
  const adminEmail = 'admin@degluma.com';
  const adminPassword = 'password123'; // change in production
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const existingAdmin = await prisma.user.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        password: hashedPassword,
      },
    });
    console.log(`Created admin user: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log('Admin user already exists.');
  }

  // 2. Clear existing sections to avoid duplicates on re-seed
  await prisma.section.deleteMany({ where: { page: 'home' }});

  // 3. Create Default Home Page Sections (Based on the current website design)
  const homeSections = [
    {
      page: 'home',
      name: 'header',
      type: 'Header',
      order: 0,
      isActive: true,
      content: {
        logoUrl: "",
        ctaText: "Besoin d’aide ?",
        ctaLink: "/#help",
        menuItems: [
          { name: 'Accueil', href: '/#hero' },
          { name: 'À propos', href: '/#about' },
          { name: 'Services', href: '/#services' },
          { name: 'Équipe', href: '/#team' },
          { name: 'Contact', href: '/#contact' }
        ]
      }
    },
    {
      page: 'home',
      name: 'hero',
      type: 'Hero',
      order: 10,
      isActive: true,
      content: {
        title: "Un espace d’écoute bienveillant",
        subtitle: "BIENVENUE CHEZ DEGLUMA",
        description: "Un accompagnement psychosocial confidentiel pour enfants, jeunes et familles. Parlez à un expert aujourd'hui.",
        primaryButtonText: "Parler à un conseiller",
        primaryButtonLink: "#contact"
      }
    },
    {
      page: 'home',
      name: 'about',
      type: 'About',
      order: 15,
      isActive: true,
      content: {
        eyebrow: "QUI SOMMES-NOUS ?",
        title: "Briser le silence, construire l'espoir.",
        description1: "Degluma (« Écoute-moi ») est née d’un récit simple : au Sénégal, les problématiques liées à la santé mentale prennent une ampleur croissante. Nous offrons un espace sûr, bienveillant et confidentiel.",
        description2: "Portée par une nouvelle génération de travailleurs sociaux et psychologues engagés, notre approche est moderne, accessible et respectueuse de la dignité humaine.",
        missionTitle: "Notre Mission",
        missionText: "Rendre l’écoute professionnelle accessible à tous.",
        values: [
          { title: "Bienveillance", text: "Écoute sans jugement" },
          { title: "Confidentialité", text: "Respect du secret" },
          { title: "Inclusion", text: "Accès pour tous" }
        ]
      }
    },
    {
      page: 'home',
      name: 'remotesupport',
      type: 'RemoteSupport',
      order: 99,
      isActive: false,
      content: {
        title: "Accompagnement à distance",
        description: "Profitez d'un soutien psychosocial où que vous soyez. Notre plateforme vous connecte avec des experts qualifiés pour des séances en toute confidentialité.",
        benefits: [
          { title: "Consultation psychologique en ligne", description: "Échangez avec votre thérapeute par vidéo ou chat sécurisé." },
          { title: "Écoute confidentielle par appel", description: "Un espace de parole libre et bienveillant, disponible 24/7." },
          { title: "Accessibilité partout au Sénégal", description: "Accédez aux meilleurs soins sans vous déplacer." },
          { title: "Prise de rendez-vous simple et rapide", description: "Réservez votre créneau en quelques clics." }
        ]
      }
    },
    {
      page: 'home',
      name: 'services',
      type: 'Services',
      order: 30,
      isActive: true,
      content: {
        eyebrow: "NOS SOLUTIONS",
        title: "Un accompagnement adapté à chaque situation",
        description: "Que vous traversiez une épreuve personnelle, familiale ou sociale, nous sommes là pour vous.",
        services: [
          { title: "Écoute active", description: "Un espace sécurisé pour verbaliser vos émotions sans jugement.", features: ["Souffrance psychologique", "Difficultés personnelles", "Confidentialité totale"] },
          { title: "Accompagnement", description: "Suivi personnalisé pour vous aider à surmonter vos épreuves.", features: ["Soutien moral", "Gestion du stress", "Renforcement personnel"] },
          { title: "Orientation", description: "Nous vous guidons vers les structures adaptées à vos besoins.", features: ["Réseau de santé", "Dispositifs sociaux", "Aide juridique"] },
          { title: "Experts qualifiés", description: "Mise en relation avec des spécialistes de la santé mentale.", features: ["Psychologues", "Travailleurs sociaux", "Médiateurs"] },
          { title: "Soutien parental", description: "Aide pour les familles face aux défis éducatifs et relationnels.", features: ["Conflits familiaux", "Communication", "Guidance parentale"] }
        ]
      }
    },
    {
      page: 'home',
      name: 'impact',
      type: 'Impact',
      order: 50,
      isActive: true,
      content: {
        stats: [
            { value: "3", label: "Piliers Fondamentaux", description: "Bien-être mental • Réduction des souffrances • Réseau d’intervenants psychosociaux" },
            { value: "100%", label: "Bienveillance", description: "Un espace sans jugement pour permettre à chacun de s'épanouir." },
            { value: "24/7", label: "Accessibilité", description: "Une aide disponible quand vous en avez le plus besoin." }
        ]
      }
    },
    {
      page: 'home',
      name: 'team',
      type: 'Team',
      order: 40,
      isActive: true,
      content: {
        title: "Des professionnels engagés.",
        subtitle: "Notre Équipe",
        description: "Une équipe passionnée, dédiée à l'écoute et au soutien de l'humain.",
        members: [
            { role: "Coordinateur", name: "Babacar Niass", image: "babacar-niass.jpeg" },
            { role: "Chargée de communication", name: "Dieynaba Touré", image: "dieynaba-toure.png" },
            { role: "Gestionnaire Administrative", name: "Olga Yolande", image: "olga-yolandei.png" },
            { role: "Chargé de la prise en charge", name: "Oumar Diamanka", image: "oumar-diamanka.png" },
            { role: "Conseiller en travail social / Resp. Recherche", name: "Mahamat Elhadj Birahim", image: "mahamat-elhadj-birahim.jpg" }
        ]
      }
    },
    {
      page: 'home',
      name: 'experts',
      type: 'Experts',
      order: 42,
      isActive: true,
      content: {
        expertsTitle: "Consultez nos spécialistes",
        expertsSubtitle: "Réseau d'experts",
        expertsDescription: "Sélectionnez le type d'expert dont vous avez besoin pour fixer un rendez-vous.",
        experts: [
            { title: "Psychologues", desc: "Soutien émotionnel et santé mentale.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>` },
            { title: "Médiateurs familiaux", desc: "Résolution de conflits et dialogue.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
            { title: "Assistants sociaux", desc: "Accompagnement dans les démarches.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
            { title: "Experts parentalité", desc: "Conseils et guidance éducative.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><circle cx="12" cy="12" r="10"/></svg>` },
            { title: "Spécialistes VBG", desc: "Prise en charge des violences.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` }
        ]
      }
    },
    {
      page: 'home',
      name: 'contact',
      type: 'Contact',
      order: 60,
      isActive: true,
      content: {
        panelTitle: "Parlons-en.",
        panelDesc: "Remplissez ce formulaire. C'est le premier pas vers le mieux-être. Nous vous répondrons en toute confidentialité.",
        phone: "+221 71 121 43 43",
        whatsapp: "+221 71 121 43 43",
        securityTitle: "100% Confidentiel",
        securityDesc: "Vos données ne sont jamais partagées. Elles servent uniquement à votre prise en charge."
      }
    },
    {
      page: 'home',
      name: 'footer',
      type: 'Footer',
      order: 100,
      isActive: true,
      content: {
        description: "Un espace d’écoute, de soutien, d’accompagnement et d’orientation psychosociale à distance.",
        phone1: "+221 71 121 42 42",
        phone2: "+221 71 121 43 43",
        email: "deglumap@gmail.com",
        location: "Sénégal",
        socialText: "Impact Social – Degluma",
        copyright: "2024 Degluma. Tous droits réservés."
      }
    }
  ];

  for (const sectionData of homeSections) {
    await prisma.section.create({ data: sectionData });
  }
  
  console.log('Created default sections for Home page.');

  console.log('Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
