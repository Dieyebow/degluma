<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      eyebrow: "QUI SOMMES-NOUS ?",
      title: "Briser le silence, construire l'espoir.",
      description1: "Degluma (« Écoute-moi ») est née d’un récit simple : au Sénégal, les problématiques liées à la santé mentale prennent une ampleur croissante. Nous offrons un espace sûr, bienveillant et confidentiel.",
      description2: "Portée par une nouvelle génération de travailleurs sociaux et psychologues engagés, notre approche est moderne, accessible et respectueuse de la dignité humaine.",
      missionTitle: "Notre Mission",
      missionText: "Rendre l’écoute professionnelle accessible à tous.",
      imageUrl: "",
      values: [
        { title: "Bienveillance", text: "Écoute sans jugement", icon: "user-check" },
        { title: "Confidentialité", text: "Respect du secret", icon: "lock" },
        { title: "Inclusion", text: "Accès pour tous", icon: "globe" }
      ]
    })
  }
});
</script>

<template>
  <section id="about" class="section about">
    <div class="container">
      <div class="about-wrapper">
        <div class="about-image-stack reveal">
          <img :src="props.data.imageUrl || '/image-gen-7.png'" alt="A propos" class="img-front" />
          <div class="img-back"></div>
          <div class="mission-tag">
            <span class="icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>
            </span>
            <div>
              <strong>{{ props.data.missionTitle || 'Notre Mission' }}</strong>
              <p>{{ props.data.missionText || 'Rendre l’écoute professionnelle accessible à tous.' }}</p>
            </div>
          </div>
        </div>
        
        <div class="about-content reveal reveal-delay-200">
          <span class="eyebrow">{{ props.data.eyebrow || 'Qui sommes-nous ?' }}</span>
          <h2 class="section-title" v-html="props.data.title || `Briser le silence, <span class='highlight'>construire l'espoir</span>.`"></h2>
          
          <div class="text-block">
            <p>{{ props.data.description1 }}</p>
            <p v-if="props.data.description2">{{ props.data.description2 }}</p>
          </div>
          
          <div class="values-grid">
            <div class="value-item" v-for="(val, index) in props.data.values" :key="index">
              <span class="value-icon">
                <!-- Fallback to static if icon is not provided as SVG -->
                <svg v-if="index === 0" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>
                <svg v-else-if="index === 1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" x2="22" y1="12" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              </span>
              <div class="value-text">
                <h4>{{ val.title }}</h4>
                <p>{{ val.text }}</p>
              </div>
            </div>
          </div>
          
          <a href="#team" class="link-arrow">Rencontrer l'équipe <span>→</span></a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: var(--spacing-xl) 0;
  background-color: var(--color-background);
}

.about-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: var(--spacing-xl);
  align-items: center;
}

.about-image-stack {
  position: relative;
  padding: 2rem;
}

.img-front {
  position: relative;
  border-radius: 40px 40px 160px 40px;
  z-index: 2;
  box-shadow: var(--shadow-lg);
  width: 100%;
  aspect-ratio: 1/1.1;
  object-fit: cover;
  border: 4px solid white;
}

.img-back {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: var(--color-accent);
  border-radius: 40px 160px 40px 40px;
  z-index: 1;
  transform: rotate(-4deg);
  opacity: 0.6;
}

.mission-tag {
  position: absolute;
  top: 20px;
  right: -20px;
  background: white;
  padding: 1rem;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-lg);
  display: flex;
  align-items: center;
  gap: 1rem;
  z-index: 3;
  max-width: 240px;
  border: 1px solid var(--color-border);
}

.mission-tag .icon {
  font-size: 1.5rem;
}

.mission-tag strong {
  display: block;
  font-size: 0.9rem;
  color: var(--color-primary-dark);
}

.mission-tag p {
  font-size: 0.75rem;
  margin: 0;
  color: var(--color-text-light);
}

.eyebrow {
  font-family: var(--font-body);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 0.85rem;
  color: var(--color-secondary);
  display: block;
  margin-bottom: var(--spacing-sm);
}

.section-title {
  font-size: 3.5rem;
  color: var(--color-primary-dark);
  margin-bottom: var(--spacing-md);
  line-height: 1.1;
}

.highlight {
  position: relative;
  color: var(--color-primary);
}

.highlight::after {
  content: '';
  position: absolute;
  bottom: 8px;
  left: 0;
  width: 100%;
  height: 12px;
  background-color: rgba(74, 124, 89, 0.1);
  z-index: -1;
}

.text-block p {
  color: var(--color-text);
  margin-bottom: var(--spacing-md);
  font-size: 1.2rem;
  line-height: 1.6;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin: var(--spacing-lg) 0;
  padding: 1.5rem;
  background: white;
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--color-border);
}

.value-item {
  text-align: center;
}

.value-icon {
  font-size: 1.5rem;
  display: block;
  margin-bottom: 0.5rem;
}

.value-text h4 {
  font-size: 0.9rem;
  margin-bottom: 0.25rem;
  color: var(--color-primary-dark);
}

.value-text p {
  font-size: 0.75rem;
  color: var(--color-text-light);
  margin: 0;
}

.link-arrow {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 800;
  color: var(--color-text);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  font-size: 0.95rem;
  border-bottom: 2px solid var(--color-secondary);
  padding-bottom: 4px;
  transition: all 0.2s;
}

.link-arrow span {
  transition: transform 0.2s;
}

.link-arrow:hover {
  color: var(--color-secondary);
}

.link-arrow:hover span {
  transform: translateX(8px);
}

@media (max-width: 960px) {
  .section {
    padding: var(--spacing-lg) 0;
  }

  .about-wrapper {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--spacing-lg);
  }
  
  .about-image-stack {
    max-width: 450px;
    margin: 0 auto;
    padding: 1rem;
  }
  
  .mission-tag {
    right: 50%;
    transform: translateX(50%);
    top: -30px;
    width: 90%;
    max-width: 280px;
  }
  
  .values-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 1.5rem;
  }
  
  .section-title {
    font-size: 2.75rem;
  }

  .link-arrow {
    margin-top: 1rem;
  }

  .text-block p {
    font-size: 1.1rem;
  }
}

@media (max-width: 600px) {
  .section-title {
    font-size: 2.25rem;
  }
  
  .img-front {
    border-radius: 30px 30px 80px 30px;
  }

  .img-back {
    border-radius: 30px 80px 30px 30px;
  }
}
</style>
