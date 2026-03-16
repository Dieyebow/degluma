<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      description: "Un espace d’écoute, de soutien, d’accompagnement et d’orientation psychosociale à distance.",
      phone1: "+221 71 121 42 42",
      phone2: "+221 71 121 43 43",
      email: "deglumap@gmail.com",
      location: "Sénégal",
      socialText: "Impact Social – Degluma",
      copyright: "2024 Degluma. Tous droits réservés."
    })
  }
});
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="logo">
             <img src="@/assets/images/logo.png" alt="Degluma Logo" class="footer-logo" />
             <!-- Fallback text if logo is hard to see on dark bg, but assuming logo fits -->
          </div>
          <p class="footer-desc">
            {{ props.data.description || 'Un espace d’écoute, de soutien, d’accompagnement et d’orientation psychosociale à distance.' }}
          </p>
        </div>
        
        <div class="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><a href="#hero">Accueil</a></li>
            <li><a href="#about">Qui sommes-nous</a></li>
            <li><a href="#services">Nos services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div class="footer-contact">
          <h4>Nous contacter</h4>
          <ul>
            <li v-if="props.data.phone1">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="footer-icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 
              <a :href="`tel:${props.data.phone1.replace(/\s+/g, '')}`">{{ props.data.phone1 }}</a>
            </li>
             <li v-if="props.data.phone2">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="footer-icon"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> 
              <a :href="`tel:${props.data.phone2.replace(/\s+/g, '')}`">{{ props.data.phone2 }}</a>
            </li>
            <li v-if="props.data.email">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="footer-icon"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg> 
              <a :href="`mailto:${props.data.email}`">{{ props.data.email }}</a>
            </li>
            <li v-if="props.data.location">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="footer-icon"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> 
              <span>{{ props.data.location }}</span>
            </li>
          </ul>
        </div>
        
         <div class="footer-social">
          <h4>Suivez-nous</h4>
          <div class="social-icons">
            <a href="#" class="social-icon">Facebook</a>
          </div>
          <p class="social-text">{{ props.data.socialText }}</p>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; {{ props.data.copyright || '2024 Degluma. Tous droits réservés.' }} | <router-link to="/policy">Politique de confidentialité</router-link></p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: var(--color-primary);
  color: white;
  padding: var(--spacing-xl) 0 var(--spacing-md);
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-lg);
}

.footer-logo {
  height: 40px;
  filter: brightness(0) invert(1); /* Make logo white if it's transparent */
  margin-bottom: var(--spacing-sm);
}

.footer-desc {
  font-size: 0.9rem;
  opacity: 0.8;
  line-height: 1.6;
}

.footer h4 {
  color: white;
  font-size: 1.1rem;
  margin-bottom: var(--spacing-md);
  position: relative;
}

.footer h4::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -8px;
  width: 40px;
  height: 2px;
  background-color: var(--color-secondary);
}

.footer ul {
  list-style: none;
}

.footer li {
  margin-bottom: 0.75rem;
}

.footer a {
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.95rem;
  transition: color var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: 1rem; /* Further increased gap for better legibility */
}

.footer a:hover {
  color: var(--color-secondary);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: var(--spacing-md);
  text-align: center;
  font-size: 0.85rem;
  opacity: 0.6;
}

.social-icon {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  border-radius: var(--radius-full);
  margin-right: 0.75rem; /* Increased spacing */
  font-size: 0.9rem;
}

.social-icon:hover {
  background: var(--color-secondary);
  color: white;
}

.social-text {
  margin-top: var(--spacing-xs);
  font-size: 0.9rem;
  opacity: 0.8;
}
</style>
