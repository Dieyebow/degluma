<script setup>
import { store } from '../store'
import { defineProps, computed } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      title: "Des professionnels engagés.",
      subtitle: "Notre Équipe",
      description: "Une équipe passionnée, dédiée à l'écoute et au soutien de l'humain.",
      members: [
        { role: "Coordinateur", name: "Babacar Niass", image: "babacar-niass.jpeg" },
        { role: "Chargée de communication", name: "Dieynaba Touré", image: "dieynaba-toure.png" },
        { role: "Gestionnaire Administrative", name: "Olga Yolande", image: "olga-yolandei.png" },
        { role: "Chargé de la prise en charge", name: "Oumar Diamanka", image: "oumar-diamanka.png" },
        { role: "Conseiller en travail social / Resp. Recherche", name: "Mahamat Elhadj Birahim", image: "mahamat-elhadj-birahim.jpg" }
      ],
      experts: [
        { title: "Psychologues", desc: "Soutien émotionnel et santé mentale.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/><path d="M12 6v6l4 2"/></svg>` },
        { title: "Médiateurs familiaux", desc: "Résolution de conflits et dialogue.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>` },
        { title: "Assistants sociaux", desc: "Accompagnement dans les démarches.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>` },
        { title: "Experts parentalité", desc: "Conseils et guidance éducative.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><circle cx="12" cy="12" r="10"/></svg>` },
        { title: "Spécialistes VBG", desc: "Prise en charge des violences.", icon: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>` }
      ]
    })
  }
});



const getImageUrl = (name) => {
  return new URL(`../assets/images/teams/${name}`, import.meta.url).href
}

import { ref, onMounted, onUnmounted } from 'vue';
const gridRef = ref(null);
let autoScrollInterval = null;

const scrollList = (direction) => {
  if (!gridRef.value) return;
  const amount = 320; 
  gridRef.value.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
}

const startAutoScroll = () => {
  autoScrollInterval = setInterval(() => {
    if (!gridRef.value) return;
    const { scrollLeft, scrollWidth, clientWidth } = gridRef.value;
    // If reached end, scroll back to start
    if (scrollLeft + clientWidth >= scrollWidth - 10) {
      gridRef.value.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      scrollList('right');
    }
  }, 4000); // 4 seconds
};

const stopAutoScroll = () => {
  if (autoScrollInterval) clearInterval(autoScrollInterval);
};

onMounted(() => {
  startAutoScroll();
});

onUnmounted(() => {
  stopAutoScroll();
});

const displayExperts = computed(() => {
  if (props.data && props.data.experts && props.data.experts.length > 0) {
    return props.data.experts;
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
</script>

<template>
  <section id="team" class="team-section">
    <div class="container lg-container">
      <!-- Team Header -->
      <div class="section-header text-center reveal">
        <span class="eyebrow">{{ data.subtitle || 'Notre Équipe' }}</span>
        <h2 class="section-title">{{ data.title }}</h2>
        <p class="section-desc">{{ data.description }}</p>
      </div>

      <!-- Team Carousel -->
      <div 
        class="carousel-wrapper mb-24 reveal"
        @mouseenter="stopAutoScroll"
        @mouseleave="startAutoScroll"
      >
        <button @click="scrollList('left')" class="slide-arrow prev" aria-label="Précédent">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        
        <div ref="gridRef" class="team-grid">
          <div 
            v-for="(member, idx) in data.members" 
            :key="idx" 
            class="team-member"
            :class="`reveal-delay-${(idx + 1) * 100}`"
          >
            <div class="member-card">
              <div class="avatar-wrapper">
                <div class="avatar-circle">
                  <img :src="getImageUrl(member.image)" :alt="member.name" class="avatar-img" />
                </div>
                <div class="status-indicator"></div>
              </div>
              <div class="member-info">
                <h4 class="member-name">{{ member.name }}</h4>
                <p class="member-role">{{ member.role }}</p>
              </div>
            </div>
          </div>
        </div>

        <button @click="scrollList('right')" class="slide-arrow next" aria-label="Suivant">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>

      <!-- Experts Scroller Section -->
      <div class="experts-section reveal">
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
    </div>
  </section>
</template>

<style scoped>
.team-section {
  padding: var(--spacing-xl) 0;
  background-color: #f8fafc;
  position: relative;
  overflow: hidden;
}

.team-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 400px;
  background: linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 100%);
  z-index: 1;
}

.lg-container {
  max-width: 1200px;
  position: relative;
  z-index: 2;
}

.mb-24 { margin-bottom: 6rem; }
.text-center { text-align: center; }
.text-center.compact { margin-bottom: 3rem; }

.section-header {
  max-width: 700px;
  margin: 0 auto 5rem;
}

.eyebrow {
  display: inline-block;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.85rem;
  color: var(--color-secondary);
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 4rem;
  color: var(--color-primary-dark);
  margin-bottom: 1.5rem;
  letter-spacing: -1px;
}

.section-desc {
  font-size: 1.25rem;
  color: var(--color-text-light);
  line-height: 1.6;
}

/* Team Grid */
/* Team Carousel Slider */
.carousel-wrapper {
  position: relative;
  width: 100%;
}

.team-grid {
  display: flex;
  overflow-x: auto;
  gap: 2.5rem;
  scroll-snap-type: x mandatory;
  padding: 1rem 0.5rem 3.5rem 0.5rem;
  scroll-behavior: smooth;
}

/* Hide Scrollbar */
.team-grid::-webkit-scrollbar {
  display: none;
}
.team-grid {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}

.team-member {
  flex: 0 0 280px; 
  scroll-snap-align: start;
}

/* Slide Arrows */
.slide-arrow {
  position: absolute;
  top: 45%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: white;
  border: 1px solid rgba(0,0,0,0.04);
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 10;
  color: var(--color-primary);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-arrow:hover {
  background: var(--color-primary);
  color: white;
  transform: translateY(-50%) scale(1.08);
  box-shadow: 0 12px 24px rgba(var(--color-primary-rgb), 0.15);
}

.slide-arrow.prev { left: -15px; }
.slide-arrow.next { right: -15px; }

.member-card {
  text-align: center;
  transition: all 0.5s cubic-bezier(0.23, 1, 0.32, 1);
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.member-card:hover {
  transform: translateY(-8px);
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 2rem;
}

.avatar-circle {
  width: 160px;
  height: 160px;
  border-radius: 50%;
  overflow: hidden;
  border: 4px solid #f8fafc;
  transition: all 0.5s ease;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
}

.member-card:hover .avatar-circle {
  border-color: var(--color-primary);
}

.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s ease;
}

.member-card:hover .avatar-img {
  transform: scale(1.1);
}

.status-indicator {
  position: absolute;
  bottom: 15px;
  right: 15px;
  width: 28px;
  height: 28px;
  background-color: #10b981;
  border: 4px solid white;
  border-radius: 50%;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
}

.member-name {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  color: #11352b; /* Dark Green matching design */
  margin-bottom: 0.25rem;
  font-weight: 800;
}

.member-role {
  font-size: 0.75rem;
  font-weight: 800;
  color: #2e7d32; /* Mid Green matching design */
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Experts Section */
.experts-section {
  background: white;
  border-radius: 4rem;
  padding: 6rem 1.5rem;
  position: relative;
  overflow: hidden;
  box-shadow: 0 40px 100px rgba(0,0,0,0.05);
}

.experts-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(var(--color-primary-rgb), 0.05) 0%, rgba(255,255,255,0) 70%);
  border-radius: 50%;
}

.banner-title {
  font-size: 3rem;
  color: var(--color-primary-dark);
  margin-bottom: 1.5rem;
  letter-spacing: -0.5px;
}

.banner-desc {
  font-size: 1.2rem;
  color: var(--color-text-light);
  max-width: 650px;
  margin: 0 auto;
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

/* Responsive */
@media (max-width: 1200px) {
  .team-grid {
    max-width: none;
  }
  .slide-arrow.prev { left: 0px; }
  .slide-arrow.next { right: 0px; }
}

@media (max-width: 768px) {
  .section-title { font-size: 3rem; }
  .avatar-circle { width: 160px; height: 160px; }
  .banner-title { font-size: 2.25rem; }
  .expert-card { flex: 0 0 280px; }
  .slide-arrow { display: none; } /* On mobile touch is enough */
}

@media (max-width: 480px) {
  .section-title { font-size: 2.5rem; }
  .member-card { padding: 2rem 1rem; }
}
</style>
