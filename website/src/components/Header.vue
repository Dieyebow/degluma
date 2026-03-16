<script setup>
import { ref, onMounted, onUnmounted, defineProps } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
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
    })
  }
});

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

// Use props menuItems if available, otherwise fallback to default
const displayMenuItems = props.data.menuItems && props.data.menuItems.length > 0
  ? props.data.menuItems
  : [
      { name: 'Accueil', href: '/#hero' },
      { name: 'À propos', href: '/#about' },
      { name: 'Services', href: '/#services' },
      { name: 'Équipe', href: '/#team' },
      { name: 'Contact', href: '/#contact' }
    ];
</script>

<template>
  <header class="header-wrapper">
    <div 
      class="header-pill" 
      :class="{ 'is-scrolled': isScrolled, 'menu-open': isMobileMenuOpen }"
    >
      <div class="logo">
        <router-link to="/">
          <img :src="props.data.logoUrl || '/degluma-logo-final.png'" alt="Degluma Logo" class="logo-img" />
        </router-link>
      </div>

      <nav class="desktop-nav">
        <ul>
          <li v-for="item in displayMenuItems" :key="item.name">
            <router-link :to="item.href">{{ item.name }}</router-link>
          </li>
        </ul>
      </nav>
      
      <div class="header-actions">
        <router-link :to="props.data.ctaLink || '/#help'" class="btn-bubble">
          <span>{{ props.data.ctaText || 'Besoin d’aide ?' }}</span>
        </router-link>
        <button 
          class="mobile-toggle" 
          @click="toggleMobileMenu"
          aria-label="Toggle Menu"
          :class="{ 'active': isMobileMenuOpen }"
        >
          <span class="line line-1"></span>
          <span class="line line-2"></span>
        </button>
      </div>
    </div>

    <!-- Premium Mobile Menu Overlay -->
    <Transition name="menu-fade">
      <div v-if="isMobileMenuOpen" class="mobile-menu-overlay" @click.self="toggleMobileMenu">
        <div class="mobile-menu-panel">
          <div class="menu-header">
            <span class="menu-label">Menu</span>
            <button class="close-pill" @click="toggleMobileMenu">Fermer</button>
          </div>
          <nav class="mobile-nav">
            <ul>
              <li 
                v-for="(item, index) in displayMenuItems" 
                :key="item.name"
                :style="{ transitionDelay: `${index * 0.1}s` }"
                class="menu-item-reveal"
              >
                <router-link :to="item.href" @click="toggleMobileMenu">
                  <span class="item-num">0{{ index + 1 }}</span>
                  <span class="item-text">{{ item.name }}</span>
                  <span class="item-arrow">→</span>
                </router-link>
              </li>
            </ul>
          </nav>
          <div class="menu-footer">
            <p>Un espace d’écoute bienveillant.</p>
            <router-link to="/#contact" class="menu-cta" @click="toggleMobileMenu">Parlons-en</router-link>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.header-wrapper {
  position: fixed;
  top: var(--spacing-sm);
  left: 0;
  width: 100%;
  z-index: 1000;
  display: flex;
  justify-content: center;
  padding: 0 var(--spacing-sm);
  pointer-events: none; /* Let clicks pass through outside the pill */
}

.header-pill {
  pointer-events: auto;
  background: var(--color-surface-translucent);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 0.75rem 1.5rem;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  box-shadow: var(--shadow-sm);
  transition: all var(--transition-normal);
  width: 100%;
  max-width: 900px;
}

.header-pill.is-scrolled {
  background: rgba(255, 255, 255, 0.95);
  box-shadow: var(--shadow-md);
  padding: 0.5rem 1.5rem;
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  height: 40px;
  width: auto;
  object-fit: contain;
}

.desktop-nav ul {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.desktop-nav a {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-text);
  position: relative;
}

.desktop-nav a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 50%;
  transform: translateX(-50%) scaleX(0);
  width: 100%;
  height: 2px;
  background-color: var(--color-secondary);
  transition: transform var(--transition-fast);
  border-radius: 2px;
}

.desktop-nav a:hover::after {
  transform: translateX(-50%) scaleX(1);
}

.header-actions {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.btn-bubble {
  background-color: var(--color-primary);
  color: white;
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-full);
  font-weight: 600;
  font-size: 0.9rem;
  transition: transform var(--transition-bounce), background-color 0.2s;
}

.btn-bubble:hover {
  transform: scale(1.05);
  background-color: var(--color-primary-dark);
}

.header-pill.menu-open {
  background: white;
  border-color: var(--color-border);
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 44px;
  height: 44px;
  padding: 10px;
  position: relative;
  z-index: 1002;
}

.line {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--color-primary-dark);
  transition: transform 0.3s ease, width 0.3s ease;
  border-radius: 2px;
}

.mobile-toggle.active .line-1 {
  transform: translateY(4px) rotate(45deg);
  width: 24px;
}

.mobile-toggle.active .line-2 {
  transform: translateY(-4px) rotate(-45deg);
  width: 24px;
}

/* Premium Mobile Menu Overlay */
.mobile-menu-overlay {
  position: fixed;
  inset: 0;
  background: rgba(47, 82, 58, 0.15); /* Primary dark tint */
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 999;
  display: flex;
  justify-content: flex-end;
  pointer-events: auto;
}

.mobile-menu-panel {
  width: 100%;
  max-width: 420px;
  background: white;
  height: 100%;
  padding: 2.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: -20px 0 60px rgba(0,0,0,0.1);
}

.menu-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4rem;
  padding-top: 2rem;
}

.menu-label {
  text-transform: uppercase;
  letter-spacing: 3px;
  font-size: 0.8rem;
  font-weight: 800;
  color: var(--color-text-light);
}

.close-pill {
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-secondary);
  background: var(--color-background);
  padding: 0.5rem 1.25rem;
  border-radius: var(--radius-full);
}

.mobile-nav ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mobile-nav a {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  font-family: var(--font-heading);
  font-size: 2.5rem;
  color: var(--color-primary-dark);
  font-weight: 700;
  transition: transform 0.3s ease, color 0.3s ease;
}

.item-num {
  font-size: 0.9rem;
  font-family: var(--font-body);
  color: var(--color-secondary);
  font-weight: 800;
  opacity: 0.6;
}

.item-arrow {
  margin-left: auto;
  opacity: 0;
  transform: translateX(-20px);
  transition: all 0.3s ease;
}

.mobile-nav a:hover {
  color: var(--color-primary);
  transform: translateX(10px);
}

.mobile-nav a:hover .item-arrow {
  opacity: 1;
  transform: translateX(0);
}

.menu-footer {
  margin-top: auto;
  padding-top: 3rem;
  border-top: 1px solid var(--color-border);
}

.menu-footer p {
  font-size: 1rem;
  color: var(--color-text-light);
  margin-bottom: 1.5rem;
}

.menu-cta {
  display: inline-block;
  background: var(--color-primary);
  color: white;
  padding: 1rem 2rem;
  border-radius: var(--radius-full);
  font-weight: 700;
  width: 100%;
  text-align: center;
}

/* Transitions */
.menu-fade-enter-active,
.menu-fade-leave-active {
  transition: opacity 0.4s ease;
}

.menu-fade-enter-from,
.menu-fade-leave-to {
  opacity: 0;
}

.menu-fade-enter-active .mobile-menu-panel {
  animation: slideIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.menu-fade-leave-active .mobile-menu-panel {
  animation: slideIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) reverse;
}

@keyframes slideIn {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

/* Entrance Animation for Menu Items */
.menu-open .menu-item-reveal {
  animation: revealUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

@keyframes revealUp {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 968px) {
  .header-pill {
    max-width: 100%;
    margin: 0 1rem;
  }
}

@media (max-width: 768px) {
  .desktop-nav {
    display: none;
  }
  
  .mobile-toggle {
    display: flex;
  }
  
  .btn-bubble {
    display: none;
  }

  .header-pill {
    padding: 0.5rem 1rem;
  }

  .logo-img {
    height: 32px;
  }
}
</style>
