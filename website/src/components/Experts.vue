<script setup>
import { defineProps, ref, onMounted, computed } from 'vue';
import { store } from '../store'
import axios from 'axios'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      expertsSubtitle: "Réseau d'experts",
      expertsTitle: "Consultez nos spécialistes",
      expertsDescription: "Sélectionnez le type d'expert dont vous avez besoin pour fixer un rendez-vous."
    })
  }
});

const dynExperts = ref([]);

const fetchExperts = async () => {
  try {
    const response = await axios.get('/api/experts');
    dynExperts.value = response.data;
  } catch (error) {
    console.error("Failed to load experts carousel:", error);
  }
}

const displayExperts = computed(() => {
  if (props.data && props.data.experts && props.data.experts.length > 0) {
    return props.data.experts;
  }
  if (dynExperts.value.length > 0) {
    return dynExperts.value;
  }
  return [
    { title: "Psychologues", desc: "Soutien émotionnel et santé mentale.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>` },
    { title: "Médiateurs familiaux", desc: "Résolution de conflits et dialogue.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
    { title: "Assistants sociaux", desc: "Accompagnement dans les démarches.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
    { title: "Experts parentalité", desc: "Conseils et guidance éducative.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><circle cx="12" cy="12" r="10"/></svg>` },
    { title: "Spécialistes VBG", desc: "Prise en charge des violences.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` }
  ];
});

const handleBooking = (expertTitle) => {
  store.setSelectedExpert(expertTitle);
  document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
}

onMounted(fetchExperts);
</script>

<template>
  <section class="experts-section-standalone reveal">
    <div class="container lg-container">
      <div class="section-header text-center compact">
        <span class="eyebrow">{{ data.expertsSubtitle || "Réseau d'experts" }}</span>
        <h3 class="banner-title">{{ data.expertsTitle || "Consultez nos spécialistes" }}</h3>
        <p class="banner-desc">{{ data.expertsDescription || "Sélectionnez le type d'expert dont vous avez besoin pour fixer un rendez-vous." }}</p>
      </div>

      <div class="experts-scroller-wrapper">
        <div class="experts-scroller">
          <!-- First set -->
          <div 
            v-for="(expert, i) in displayExperts" 
            :key="i" 
            class="expert-card"
          >
            <div class="expert-icon-box" v-html="expert.icon"></div>
            <h4 class="expert-name">{{ expert.title }}</h4>
            <p class="expert-description">{{ expert.desc }}</p>
            <button 
              @click="handleBooking(expert.title)" 
              class="book-btn"
            >
              Prendre RDV
            </button>
          </div>
          <!-- Duplicated set for infinite effect -->
          <div 
            v-for="(expert, i) in displayExperts" 
            :key="'dup-' + i" 
            class="expert-card"
          >
            <div class="expert-icon-box" v-html="expert.icon"></div>
            <h4 class="expert-name">{{ expert.title }}</h4>
            <p class="expert-description">{{ expert.desc }}</p>
            <button 
              @click="handleBooking(expert.title)" 
              class="book-btn"
            >
              Prendre RDV
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.experts-section-standalone {
  padding: 8rem 0;
  background-color: white;
  position: relative;
  overflow: hidden;
  box-shadow: 0 40px 100px rgba(0,0,0,0.05);
}

.experts-section-standalone::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(var(--color-primary-rgb), 0.05) 0%, rgba(255,255,255,0) 70%);
  border-radius: 50%;
}

.container {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.section-header {
  margin-bottom: 4rem;
}

.section-header.compact {
  margin-bottom: 2rem;
}

.eyebrow {
  display: inline-block;
  font-size: 0.9rem;
  font-weight: 800;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 2px;
  margin-bottom: 1rem;
  background: rgba(var(--color-primary-rgb), 0.08);
  padding: 0.5rem 1.25rem;
  border-radius: 100px;
}

.banner-title {
  font-size: 3rem;
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  margin-bottom: 1.5rem;
  letter-spacing: -0.5px;
  font-weight: 800;
}

.banner-desc {
  font-size: 1.2rem;
  color: var(--color-text-light);
  max-width: 650px;
  margin: 0 auto;
  line-height: 1.6;
}

.experts-scroller-wrapper {
  margin-top: 5rem;
  overflow: hidden;
  position: relative;
  mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
  -webkit-mask-image: linear-gradient(to right, transparent, black 15%, black 85%, transparent);
}

.experts-scroller {
  display: flex;
  gap: 2.5rem;
  padding: 2.5rem 0;
  width: max-content;
  animation: scroll 40s linear infinite;
}

.experts-scroller:hover {
  animation-play-state: paused;
}

@keyframes scroll {
  0% { transform: translateX(0); }
  100% { transform: translateX(calc(-50% - 1.25rem)); }
}

.expert-card {
  flex: 0 0 320px;
  background-color: #f8fafc;
  padding: 3rem 2.5rem;
  border-radius: 3rem;
  text-align: center;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  display: flex;
  flex-direction: column;
  align-items: center;
  border: 1px solid rgba(0,0,0,0.02);
}

.expert-card:hover {
  background-color: white;
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0,0,0,0.06);
  border-color: var(--color-primary-light);
}

.expert-icon-box {
  width: 70px;
  height: 70px;
  background-color: white;
  border-radius: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary);
  margin-bottom: 2rem;
  box-shadow: 0 10px 20px rgba(0,0,0,0.05);
  transition: all 0.4s ease;
}

.expert-card:hover .expert-icon-box {
  background: var(--color-primary);
  color: white;
  transform: rotate(10deg);
}

.expert-name {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  color: var(--color-primary-dark);
  margin-bottom: 1rem;
  font-weight: 700;
}

.expert-description {
  font-size: 1rem;
  color: var(--color-text-light);
  line-height: 1.6;
  margin-bottom: 2.5rem;
}

.book-btn {
  margin-top: auto;
  padding: 1rem 2.5rem;
  background: white;
  border: 2px solid var(--color-primary-light);
  color: var(--color-primary);
  border-radius: 100px;
  font-weight: 800;
  font-size: 0.95rem;
  cursor: pointer;
  transition: all 0.4s ease;
  box-shadow: 0 4px 12px rgba(var(--color-primary-rgb), 0.05);
}

.book-btn:hover {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
  transform: translateY(-3px);
  box-shadow: 0 12px 24px rgba(var(--color-primary-rgb), 0.2);
}

.text-center {
  text-align: center;
}

@media (max-width: 768px) {
  .banner-title { font-size: 2.25rem; }
  .expert-card { flex: 0 0 280px; }
}
</style>
