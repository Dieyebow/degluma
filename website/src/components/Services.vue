<script setup>
import { defineProps, computed } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      eyebrow: "NOS SOLUTIONS",
      title: "Un accompagnement adapté à chaque situation",
      description: "Que vous traversiez une épreuve personnelle, familiale ou sociale, nous sommes là pour vous.",
      services: []
    })
  }
});

const defaultServices = [
  {
    title: "Écoute active",
    description: "Un espace sécurisé pour verbaliser vos émotions sans jugement.",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 13c1 1 2 2 3 2s2-1 3-2"/><path d="M12 22a3 3 0 0 0 3-3V7l-4 4"/></svg>`,
    features: ["Souffrance psychologique", "Difficultés personnelles", "Confidentialité totale"]
  },
  {
    title: "Accompagnement",
    description: "Suivi personnalisé pour vous aider à surmonter vos épreuves.",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.82 2.96 0l2.96-2.96a2.17 2.17 0 0 0 0-3.08 2.17 2.17 0 0 0-3.08 0l-.46.46Z"/></svg>`,
    features: ["Soutien moral", "Gestion du stress", "Renforcement personnel"]
  },
  {
    title: "Orientation",
    description: "Nous vous guidons vers les structures adaptées à vos besoins.",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0l4.212 2.106Z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/></svg>`,
    features: ["Réseau de santé", "Dispositifs sociaux", "Aide juridique"]
  },
  {
    title: "Experts qualifiés",
    description: "Mise en relation avec des spécialistes de la santé mentale.",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    features: ["Psychologues", "Travailleurs sociaux", "Médiateurs"]
  },
  {
    title: "Soutien parental",
    description: "Aide pour les familles face aux défis éducatifs et relationnels.",
    icon: `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 5 6.3"/><path d="M12 3v2"/><circle cx="12" cy="12" r="10"/></svg>`,
    features: ["Conflits familiaux", "Communication", "Guidance parentale"]
  }
];

const displayServices = computed(() => {
  return props.data.services && props.data.services.length > 0 
    ? props.data.services 
    : defaultServices;
});

const arrowUpRight = `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>`;
</script>

<template>
  <section id="services" class="services-section">
    <div class="container lg-container">
      <!-- Header -->
      <div class="services-header reveal">
        <div class="header-main">
          <span class="eyebrow">{{ props.data.eyebrow || 'Nos Solutions' }}</span>
          <h2 class="section-title" v-html="props.data.title || `Un accompagnement adapté à chaque <span class='highlight'>situation</span>`"></h2>
          <p class="section-desc">
            {{ props.data.description || 'Que vous traversiez une épreuve personnelle, familiale ou sociale, nous sommes là pour vous.' }}
          </p>
        </div>
        <a href="#contact" class="header-cta hidden-mobile">
          Faire une demande <span class="arrow-icon" v-html="arrowUpRight"></span>
        </a>
      </div>

      <!-- Grid -->
      <div class="services-grid">
        <div 
          v-for="(service, index) in displayServices" 
          :key="index" 
          class="service-card reveal"
          :class="`reveal-delay-${(index + 1) * 100}`"
        >
          <div class="card-top">
            <div class="icon-box" v-html="service.icon || `<svg viewBox='0 0 24 24' width='28' height='28' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><circle cx='12' cy='12' r='10'/></svg>`"></div>
            <div class="hover-arrow" v-html="arrowUpRight"></div>
          </div>
          
          <h3 class="service-title">{{ service.title }}</h3>
          <p class="service-text">{{ service.description }}</p>
          
          <div class="feature-list" v-if="service.features && service.features.length">
            <div v-for="(feature, idx) in service.features" :key="idx" class="feature-item">
              <span class="dot"></span>
              {{ feature }}
            </div>
          </div>
        </div>

        <!-- Call to Action Card -->
        <div class="cta-card reveal reveal-delay-600">
          <div class="cta-inner">
            <h3 class="cta-title">Besoin d'aide maintenant ?</h3>
            <p class="cta-text">Ne restez pas seul avec vos difficultés.</p>
            <a href="#contact" class="cta-button">Nous contacter</a>
          </div>
          <div class="cta-visual-element"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-section {
  padding: var(--spacing-xl) 0;
  background-color: white;
  position: relative;
}

.lg-container {
  max-width: 1280px;
}

/* Header */
.services-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 4rem;
  gap: 1.5rem;
}

.header-main {
  max-width: 650px;
}

.eyebrow {
  display: block;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  font-size: 0.8rem;
  color: var(--color-secondary);
  margin-bottom: 0.5rem;
}

.section-title {
  font-size: 3rem;
  line-height: 1.1;
  color: var(--color-primary-dark);
  margin-bottom: 1rem;
}

.highlight {
  color: var(--color-primary);
}

.section-desc {
  font-size: 1.2rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

.header-cta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  color: var(--color-primary);
  transition: all 0.3s ease;
}

.header-cta:hover {
  gap: 0.75rem;
  color: var(--color-primary-dark);
}

.arrow-icon {
  margin-top: 2px;
}

/* Grid */
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.service-card {
  background-color: #fdfaf5; /* sand-50 */
  padding: 2.5rem;
  border-radius: 2.5rem;
  border: 1px solid transparent;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  display: flex;
  flex-direction: column;
}

.service-card:hover {
  background-color: white;
  box-shadow: 0 20px 40px rgba(0,0,0,0.06);
  border-color: #f1f1f1;
  transform: translateY(-8px);
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.icon-box {
  background-color: white;
  padding: 1rem;
  border-radius: 1.25rem;
  color: var(--color-primary);
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.service-card:hover .icon-box {
  background-color: var(--color-primary);
  color: white;
}

.hover-arrow {
  opacity: 0;
  color: #ccc;
  transition: opacity 0.3s ease, transform 0.3s ease;
  transform: translateX(-10px);
}

.service-card:hover .hover-arrow {
  opacity: 1;
  transform: translateX(0);
}

.service-title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  color: var(--color-primary-dark);
  margin-bottom: 1rem;
}

.service-text {
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: 2rem;
  font-size: 1.05rem;
}

.feature-list {
  margin-top: auto;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(0,0,0,0.05);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.feature-item {
  display: flex;
  align-items: center;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text);
}

.dot {
  width: 6px;
  height: 6px;
  background-color: var(--color-secondary);
  border-radius: 50%;
  margin-right: 0.75rem;
}

/* CTA Card */
.cta-card {
  background-color: var(--color-primary-dark);
  border-radius: 2.5rem;
  padding: 2.5rem;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: center;
  text-align: center;
  color: white;
}

.cta-inner {
  position: relative;
  z-index: 2;
}

.cta-title {
  font-size: 1.75rem;
  font-weight: 800;
  margin-bottom: 0.75rem;
  color: white;
}

.cta-text {
  color: white;
  margin-bottom: 1.5rem;
  opacity: 0.9;
}

.cta-button {
  display: inline-block;
  background-color: white;
  color: var(--color-primary-dark);
  padding: 0.8rem 1.75rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  transition: all 0.3s ease;
}

.cta-button:hover {
  background-color: #f1f1f1;
  transform: scale(1.05);
}

.cta-visual-element {
  position: absolute;
  top: -20%;
  right: -20%;
  width: 150%;
  height: 150%;
  background-color: rgba(255,255,255,0.03);
  border-radius: 50%;
  transform: rotate(15deg);
  z-index: 1;
}

/* Responsive */
@media (max-width: 968px) {
  .services-header {
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
  }
  
  .hidden-mobile {
    display: none;
  }
  
  .section-title {
    font-size: 2.5rem;
  }
}

@media (max-width: 480px) {
  .section-title {
    font-size: 2rem;
  }
  
  .service-card, .cta-card {
    padding: 2rem;
    border-radius: 2rem;
  }
  
  .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>
