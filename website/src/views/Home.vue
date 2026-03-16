<script setup>
import { onMounted, ref, nextTick } from 'vue'
import axios from 'axios'

import Header from '../components/Header.vue'
import Hero from '../components/Hero.vue'
import RemoteSupport from '../components/RemoteSupport.vue'
import About from '../components/About.vue'
import Services from '../components/Services.vue'
import Team from '../components/Team.vue'
import Experts from '../components/Experts.vue'
import Impact from '../components/Impact.vue'
import ContactForm from '../components/ContactForm.vue'
import Footer from '../components/Footer.vue'

// Map string names from DB to actual Vue Components
const componentMap = {
  'Hero': Hero,
  'Impact': Impact,
  'Team': Team,
  'Experts': Experts,
  'About': About,
  'Services': Services,
  'RemoteSupport': RemoteSupport,
  'Contact': ContactForm
};

const sections = ref([]);
const footerSection = ref(null);
const headerSection = ref(null);
const loading = ref(true);

onMounted(async () => {
  try {
    const response = await axios.get('/api/sections?page=home');
    if (response.data && response.data.length > 0) {
      // Extract footer and header to render at specific positions
      footerSection.value = response.data.find(s => s.type === 'Footer');
      headerSection.value = response.data.find(s => s.type === 'Header');
      sections.value = response.data.filter(s => s.type !== 'Footer' && s.type !== 'Header');
    }
  } catch (err) {
    console.error("Failed to load dynamic sections:", err);
  } finally {
    loading.value = false;
    
    // Wait for DOM to update with dynamic components before observing them
    await nextTick();
    initIntersectionObserver();
  }
})

const initIntersectionObserver = () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active')
      }
    })
  }, {
    threshold: 0.05,
    rootMargin: '0px 0px -20px 0px'
  })

  document.querySelectorAll('section, .reveal').forEach((el) => {
    if (!el.classList.contains('reveal')) {
      el.classList.add('reveal')
    }
    observer.observe(el)
  })
}
</script>

<template>
  <div class="app-container">
    <Header :data="headerSection ? headerSection.content : undefined" />
    <main v-if="loading">
      <div style="padding: 100px; text-align: center; font-size: 1.5rem;">Chargement des données...</div>
    </main>
    <main v-else>
      <!-- Dynamic Sections (Hero, Impact, Team, etc.) -->
      <template v-if="sections.length > 0">
        <!-- For proper ordering we map manually or use a loop. Since some components are static (About, Services, RemoteSupport)... -->
        <!-- In a fully dynamic site, EVERYTHING would be in the DB. For now, we mix them if needed or just loop the DB ones -->
        <component 
          v-for="section in sections" 
          :key="section.id" 
          :is="componentMap[section.type]" 
          :data="section.content" 
        />
      </template>
      
      <!-- Fallback if DB is empty -->
      <template v-else>
        <Hero />
        <RemoteSupport />
        <About />
        <Services />
        <Team />
        <Experts />
        <Impact />
        <ContactForm />
      </template>
    </main>
    <Footer :data="footerSection ? footerSection.content : undefined" />
  </div>
</template>
