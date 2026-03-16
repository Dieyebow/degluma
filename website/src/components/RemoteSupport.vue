<script setup>
import { defineProps, computed } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: "Accompagnement à distance",
      description: "Profitez d'un soutien psychosocial où que vous soyez. Notre plateforme vous connecte avec des experts qualifiés pour des séances en toute confidentialité.",
      benefits: [],
      imageUrl: ""
    })
  }
});

const defaultBenefits = [
  {
    title: "Consultation psychologique en ligne",
    description: "Échangez avec votre thérapeute par vidéo ou chat sécurisé.",
    icon: 1
  },
  {
    title: "Écoute confidentielle par appel",
    description: "Un espace de parole libre et bienveillant, disponible 24/7.",
    icon: 2
  },
  {
    title: "Accessibilité partout au Sénégal",
    description: "Accédez aux meilleurs soins sans vous déplacer.",
    icon: 3
  },
  {
    title: "Prise de rendez-vous simple et rapide",
    description: "Réservez votre créneau en quelques clics.",
    icon: 4
  }
];

const displayBenefits = computed(() => {
  return props.data.benefits && props.data.benefits.length > 0
    ? props.data.benefits
    : defaultBenefits;
});
</script>

<template>
  <section class="remote-support-section reveal">
    <div class="container remote-grid">
      <div class="remote-content">
        <h2 class="section-title">{{ props.data.title || 'Accompagnement à distance' }}</h2>
        <p class="section-desc">
          {{ props.data.description || "Profitez d'un soutien psychosocial où que vous soyez. Notre plateforme vous connecte avec des experts qualifiés pour des séances en toute confidentialité." }}
        </p>
        
        <ul class="benefits-list">
          <li v-for="(benefit, index) in displayBenefits" :key="index" class="benefit-item">
            <div class="benefit-icon">
              <!-- Render default icons if it doesn't specify an svg or different pattern -->
              <svg v-if="index === 0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15.6 2.7a10 10 0 1 0 5.7 5.7"/><circle cx="12" cy="12" r="2"/><path d="M13.4 10.6 19 5"/></svg>
              <svg v-else-if="index === 1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              <svg v-else-if="index === 2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
            </div>
            <div class="benefit-text">
              <h3>{{ benefit.title }}</h3>
              <p>{{ benefit.description }}</p>
            </div>
          </li>
        </ul>
        
        <a href="#contact" class="btn btn-primary cta-btn">Commencer maintenant</a>
      </div>
      
      <div class="remote-image-wrapper">
        <div class="image-container">
          <img :src="props.data.imageUrl || '/remote-support.png'" alt="Accompagnement à distance" class="remote-img" />
          <div class="decorative-circle"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.remote-support-section {
  padding: var(--spacing-xl) 0;
  background-color: #fcfdfc; /* Subtle tint */
  position: relative;
  overflow: hidden;
}

/* Decorative background element */
.remote-support-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: radial-gradient(circle at 5% 5%, var(--color-accent-light) 0%, transparent 10%);
  opacity: 0.4;
  pointer-events: none;
}

.remote-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 5rem;
  align-items: center;
}

@media (max-width: 992px) {
  .remote-grid {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
  
  .remote-image-wrapper {
    order: -1;
  }
}

.section-title {
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  font-size: 2.75rem;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.section-desc {
  font-size: 1.15rem;
  color: var(--color-text);
  margin-bottom: 3rem;
  line-height: 1.7;
  max-width: 90%;
}

.benefits-list {
  list-style: none;
  padding: 0;
  margin-bottom: 3.5rem;
}

.benefit-item {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  align-items: flex-start;
  transition: transform 0.3s ease;
}

.benefit-item:hover {
  transform: translateX(10px);
}

.benefit-icon {
  background-color: white;
  color: var(--color-primary);
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: var(--shadow-sm);
  transition: all 0.3s ease;
}

.benefit-item:hover .benefit-icon {
  background-color: var(--color-primary);
  color: white;
  box-shadow: var(--shadow-md);
}

.benefit-text h3 {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.benefit-text p {
  font-size: 1rem;
  color: var(--color-text);
  line-height: 1.5;
  opacity: 0.9;
}

.remote-image-wrapper {
  position: relative;
  display: flex;
  justify-content: center;
}

.image-container {
  position: relative;
  z-index: 2;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: var(--shadow-xl);
  max-width: 100%;
}

.remote-img {
  display: block;
  width: 100%;
  height: auto;
  transition: transform 0.7s ease;
}

.image-container:hover .remote-img {
  transform: scale(1.05);
}

.decorative-circle {
  position: absolute;
  top: -15%;
  right: -15%;
  width: 70%;
  aspect-ratio: 1;
  background-color: var(--color-secondary);
  opacity: 0.08;
  border-radius: 50%;
  z-index: -1;
}

/* Explicit Premium CTA Button Styling */
.cta-btn {
  display: inline-block;
  background: var(--color-primary); /* Fallback */
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  padding: 1.2rem 2.5rem;
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 1.1rem;
  border-radius: 50px;
  text-decoration: none;
  box-shadow: 0 10px 20px -5px rgba(29, 61, 51, 0.4);
  transition: all 0.3s ease;
  border: 1px solid rgba(255,255,255,0.1);
  letter-spacing: 0.5px;
}

.cta-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 25px -5px rgba(29, 61, 51, 0.5);
  background: linear-gradient(135deg, var(--color-primary-dark) 0%, var(--color-primary) 100%);
}

.cta-btn:active {
  transform: translateY(-1px);
  box-shadow: 0 5px 10px -5px rgba(29, 61, 51, 0.4);
}
</style>
