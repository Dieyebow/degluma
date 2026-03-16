<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      stats: [
        { value: "3", label: "Piliers Fondamentaux", description: "Bien-être mental • Réduction des souffrances • Réseau d’intervenants psychosociaux" },
        { value: "100%", label: "Bienveillance", description: "Un espace sans jugement pour permettre à chacun de s'épanouir." },
        { value: "24/7", label: "Accessibilité", description: "Une aide disponible quand vous en avez le plus besoin." }
      ]
    })
  }
});
</script>

<template>
  <section id="impact" class="section impact">
    <div class="container">
      <div class="stats-grid">
        <div v-for="(stat, index) in data.stats" :key="'stat-'+index" class="contents">
          <div class="stat-item reveal" :class="{ ['reveal-delay-' + (200 * index)]: index > 0 }">
            <span class="stat-number">{{ stat.value }}</span>
            <span class="stat-label">{{ stat.label }}</span>
            <p class="stat-desc">{{ stat.description }}</p>
          </div>
          
          <div class="divider" v-if="index < data.stats.length - 1"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.section {
  padding: var(--spacing-xl) 0;
  background-color: var(--color-primary-dark);
  color: white;
  /* Add texture overlay */
  background-image: 
    linear-gradient(rgba(47, 82, 58, 0.95), rgba(47, 82, 58, 0.95)),
    url('@/assets/images/hero-bg.png'); /* Subtle texture from image */
  background-size: cover;
  background-position: center;
  background-attachment: fixed; /* Parallax effect */
}

.stats-grid {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--spacing-lg);
  max-width: 1000px;
  margin: 0 auto;
}

.stat-item {
  flex: 1;
  text-align: center;
  padding: 0 1rem;
}

.stat-number {
  display: block;
  font-family: var(--font-heading);
  font-size: 4.5rem; /* Slightly smaller for balance */
  font-weight: 700;
  color: var(--color-accent);
  line-height: 1;
  margin-bottom: var(--spacing-xs);
  text-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.stat-label {
  display: block;
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: var(--spacing-sm);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.stat-desc {
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.6;
  font-weight: 300;
}

.divider {
  width: 1px;
  height: 100px;
  background-color: rgba(255,255,255,0.2);
  align-self: center;
}

@media (max-width: 768px) {
  .stats-grid {
    flex-direction: column;
    gap: var(--spacing-xl);
  }
  
  .divider {
    width: 60px;
    height: 1px;
    margin: 0 auto;
  }
}
</style>
