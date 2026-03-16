<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: "Un espace d’écoute bienveillant",
      subtitle: "BIENVENUE CHEZ DEGLUMA",
      description: "Un accompagnement psychosocial confidentiel pour enfants, jeunes et familles. Parlez à un expert aujourd'hui.",
      primaryButtonText: "Parler à un conseiller",
      primaryButtonLink: "#contact",
      secondaryButtonText: "Découvrir nos services",
      secondaryButtonLink: "#services"
    })
  }
});
</script>

<template>
  <section id="hero" class="hero-section">
    <!-- Decorative background blobs - More opaque -->
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    
    <div class="container hero-container">
      <div class="hero-content reveal">
          <img src="/degluma-logo-final.png" alt="Degluma Logo" class="hero-logo" />
        <div class="eyebrow">{{ data.subtitle }}</div>
        <h1 class="hero-title">{{ data.title }}</h1>
        <p class="hero-desc">{{ data.description }}</p>
        
        <div class="hero-actions">
          <a :href="data.primaryButtonLink" class="btn-primary">
            {{ data.primaryButtonText }}
            <span class="arrow">→</span>
          </a>
          <a :href="data.secondaryButtonLink" class="btn-secondary-outline" v-if="data.secondaryButtonText">
            {{ data.secondaryButtonText }}
          </a>
        </div>
        
        <div class="trust-badge reveal reveal-delay-300">
          <div class="avatars">
            <img src="@/assets/images/team-1.png" alt="Team" />
            <img src="@/assets/images/team-2.png" alt="Team" />
            <img src="@/assets/images/team-3.png" alt="Team" />
            <div class="avatar-more">+5</div>
          </div>
          <div class="trust-content">
            <div class="rating">
              <span class="stars">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="#F3BA2F" stroke="#F3BA2F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="margin-right: 2px;"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </span>
              <span class="count">100% Confidentiel</span>
            </div>
            <span class="label">Soutien psychosocial sécurisé</span>
          </div>
        </div>
      </div>
      
      <div class="hero-visual reveal reveal-delay-200">
        <div class="visual-composition">
          <!-- Main Organic Image Wrapper -->
          <div class="image-main-wrapper">
            <img :src="data.imageUrl || '/image-gen (18).png'" alt="Soutien Psychosocial" class="image-main" />
            <div class="image-overlay-border"></div>
          </div>
          
          <!-- Secondary Overlapping Image -->
          <div class="image-sub-wrapper">
            <img :src="data.imageSubUrl || '/image-gen (10).png'" alt="Espace d'écoute" class="image-sub" />
          </div>

          <!-- Decorative SVG Squiggle -->
          <svg class="decorative-squiggle" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#E9C46A" d="M44.7,-76.4C58.2,-69.2,70.1,-59,78.5,-46.2C86.9,-33.4,91.8,-16.7,90.3,-0.9C88.7,14.9,80.7,29.9,70.8,42.5C60.9,55.1,49.2,65.3,35.7,71.1C22.2,76.9,6.9,78.4,-9,76.5C-24.9,74.7,-41.4,69.5,-54.6,59.8C-67.8,50.1,-77.7,35.9,-82.1,20.3C-86.6,4.7,-85.5,-12.3,-79.8,-27.9C-74,-43.5,-63.5,-57.8,-50.2,-65.2C-36.9,-72.6,-20.8,-73.2,-4.5,-65.4C11.8,-57.6,23.6,-41.4,31.2,-76.4Z" transform="translate(100 100)" opacity="0.1" />
          </svg>

          <!-- Refined Floating Label -->
          <div class="floating-label glass-panel">
            <div class="pulse-icon"></div>
            <div class="label-text">
              <strong>Soutien Émotionnel</strong>
              <span>Écoute active 24/7</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-section {
  position: relative;
  min-height: 100vh;
  padding-top: 140px;
  padding-bottom: var(--spacing-xl);
  display: flex;
  align-items: center;
  overflow: hidden;
  background-color: var(--color-background);
}

.blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  z-index: 0;
  opacity: 0.6;
}

.blob-1 {
  top: -10%;
  right: -5%;
  width: 700px;
  height: 700px;
  background: radial-gradient(circle, rgba(74, 124, 89, 0.15) 0%, rgba(255,255,255,0) 70%);
}

.blob-2 {
  bottom: -5%;
  left: -5%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(231, 111, 81, 0.12) 0%, rgba(255,255,255,0) 70%);
}

.hero-container {
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: var(--spacing-xl);
  align-items: center;
  position: relative;
  z-index: 1;
}

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  padding: 1.1rem 2.2rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--shadow-md);
  font-size: 1.05rem;
  border: 1px solid rgba(255,255,255,0.1);
}

.btn-primary:hover {
  transform: translateY(-4px) scale(1.02);
  background-color: var(--color-primary-dark);
  box-shadow: var(--shadow-lg);
}

.hero-title {
  font-size: 4.5rem;
  line-height: 1.05;
  margin-bottom: var(--spacing-md);
  color: var(--color-primary-dark);
}

/* Visual Composition Redesign */
.visual-composition {
  position: relative;
  padding: 40px;
}

.image-main-wrapper {
  position: relative;
  width: 100%;
  max-width: 480px;
  margin-left: auto;
  z-index: 2;
}

.image-main {
  width: 100%;
  height: auto;
  aspect-ratio: 4/5;
  object-fit: cover;
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  box-shadow: var(--shadow-floating);
  position: relative;
  z-index: 2;
  border: 4px solid white;
}

.image-overlay-border {
  position: absolute;
  top: 15px;
  left: -15px;
  width: 100%;
  height: 100%;
  border: 2px solid var(--color-primary-light);
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  z-index: 1;
  opacity: 0.5;
}

.image-sub-wrapper {
  position: absolute;
  bottom: -20px;
  left: 0;
  width: 45%;
  z-index: 3;
}

.image-sub {
  width: 100%;
  height: auto;
  aspect-ratio: 1/1;
  object-fit: cover;
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
  border: 6px solid white;
  box-shadow: var(--shadow-md);
}

.decorative-squiggle {
  position: absolute;
  top: -60px;
  right: -40px;
  width: 300px;
  height: 300px;
  z-index: 0;
  animation: rotate-slow 20s linear infinite;
}

.floating-label {
  position: absolute;
  top: 40%;
  right: -30px;
  z-index: 4;
  padding: 1.25rem 1.75rem;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 1.25rem;
  animation: float-refined 8s ease-in-out infinite;
  min-width: 240px;
  /* Stronger background for visibility */
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid white;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12), var(--shadow-md);
}

.pulse-icon {
  width: 12px;
  height: 12px;
  background-color: var(--color-secondary);
  border-radius: 50%;
  position: relative;
}

.pulse-icon::after {
  content: '';
  position: absolute;
  top: -6px;
  left: -6px;
  right: -6px;
  bottom: -6px;
  border: 2px solid var(--color-secondary);
  border-radius: 50%;
  animation: pulse-ring 2s infinite;
}

.label-text {
  display: flex;
  flex-direction: column;
}

.label-text strong {
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: var(--color-primary-dark);
  line-height: 1.2;
}

.label-text span {
  font-size: 0.8rem;
  color: var(--color-text-light);
  font-weight: 500;
}

@keyframes rotate-slow {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes pulse-ring {
  0% { transform: scale(0.5); opacity: 0; }
  50% { opacity: 0.5; }
  100% { transform: scale(1.5); opacity: 0; }
}

@keyframes float-refined {
  0%, 100% { transform: translateX(0) translateY(0); }
  50% { transform: translateX(10px) translateY(-15px); }
}

/* Rest of Hero Styles... kept similar for consistency but refined */
.hero-desc {
  font-size: 1.35rem;
  color: var(--color-text);
  margin-bottom: 1.5rem; /* Reduced from var(--spacing-lg) per user request */
  max-width: 550px;
  line-height: 1.6;
}

.btn-secondary-outline {
  padding: 1rem 2rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  color: var(--color-text);
  border: 2px solid var(--color-border);
  background: white;
  transition: all 0.3s;
}

.btn-secondary-outline:hover {
  border-color: var(--color-secondary);
  color: var(--color-secondary);
  background: #FFF5F2;
  transform: translateY(-2px);
}
/* Trust Badge - Redesigned */
.trust-badge {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: var(--shadow-sm);
  margin-top: var(--spacing-md);
  width: fit-content;
}

.avatars {
  display: flex;
  align-items: center;
}

.avatars img, .avatar-more {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 2px solid white;
  object-fit: cover;
  margin-left: -12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: transform 0.3s ease;
}

.avatars img:first-child { margin-left: 0; }

.avatars img:hover {
  transform: translateY(-4px);
  z-index: 10;
}

.avatar-more {
  background: var(--color-primary-light);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: 700;
  position: relative;
  z-index: 1;
}

.trust-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stars {
  color: #F3BA2F;
  font-size: 0.85rem;
  letter-spacing: 1px;
}

.trust-content .count {
  font-weight: 700;
  color: var(--color-primary-dark);
  font-size: 0.95rem;
}

.trust-content .label {
  font-size: 0.75rem;
  color: var(--color-text-light);
  font-weight: 500;
  letter-spacing: 0.2px;
}

.hero-logo {
  max-width: 280px;
  width: 100%;
  height: auto;
  margin: 0 0 1.5rem 0; /* Left aligned */
  display: block;
}

.hero-title {
  font-size: 4.5rem;
  line-height: 1.1;
  color: var(--color-primary-dark);
  margin-bottom: 1.5rem;
  font-weight: 800;
}

.eyebrow {
  display: inline-block;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 2.5px;
  font-size: 0.8rem;
  color: var(--color-primary-dark);
  background: rgba(74, 124, 89, 0.08);
  padding: 0.6rem 1.5rem;
  border-radius: var(--radius-full);
}

@media (max-width: 1100px) {
  .hero-title { font-size: 3.5rem; }
  .floating-label { right: -10px; padding: 1rem; }
}

@media (max-width: 960px) {
  .hero-section {
    padding-top: 120px;
    padding-bottom: var(--spacing-lg);
  }

  .hero-container {
    grid-template-columns: 1fr;
    text-align: center;
    gap: var(--spacing-lg);
  }
  
  .hero-actions { justify-content: center; flex-wrap: wrap; }
  .hero-desc { margin-left: auto; margin-right: auto; font-size: 1.15rem; }
  .trust-badge { justify-content: center; background: transparent; border: none; }
  
  .hero-content { order: 2; }
  .hero-visual { order: 1; max-width: 450px; margin: 0 auto; }
  
  .visual-composition { padding: 20px; }
  .image-sub-wrapper { bottom: -10px; left: -10px; width: 40%; }
  
  .floating-label {
    top: auto;
    bottom: -15px;
    right: 50%;
    transform: translateX(50%) !important;
    animation: none;
    width: 85%;
    min-width: auto;
    padding: 1rem;
  }
}

@media (max-width: 600px) {
  .hero-title { font-size: 2.25rem; }
  .hero-section { padding-top: 100px; }
  .btn-primary, .btn-secondary-outline { width: 100%; justify-content: center; }
  .hero-actions { flex-direction: column; gap: 1rem; }
  .image-main { border-radius: 100px 100px 20px 20px; } /* Slightly less aggressive blob on small screens */
}
</style>
