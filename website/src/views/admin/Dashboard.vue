<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const messagesCount = ref(0)
const sectionsCount = ref(0)
const loading = ref(true)

onMounted(async () => {
  try {
    const [messagesRes, sectionsRes] = await Promise.all([
      axios.get('/api/contact'),
      axios.get('/api/admin/sections?page=home')
    ])
    
    messagesCount.value = messagesRes.data.length
    sectionsCount.value = sectionsRes.data.length
  } catch (error) {
    console.error("Failed to fetch dashboard stats", error)
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div class="dashboard">
    <div class="welcome-banner">
      <h2>Bienvenue sur votre espace d'administration</h2>
      <p>Ici, vous pouvez modifier le texte de votre site web et consulter les demandes de contact de vos clients.</p>
    </div>

    <div v-if="loading" class="loading-state">
      Chargement des statistiques...
    </div>

    <div v-else class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon message-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <div class="stat-content">
          <h3>Demandes de contact</h3>
          <p class="stat-number">{{ messagesCount }}</p>
        </div>
        <router-link to="/admin/messages" class="stat-link">Voir tout →</router-link>
      </div>

      <div class="stat-card">
        <div class="stat-icon section-icon">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
        </div>
        <div class="stat-content">
          <h3>Sections dynamiques</h3>
          <p class="stat-number">{{ sectionsCount }}</p>
        </div>
        <router-link to="/admin/sections" class="stat-link">Gérer le contenu →</router-link>
      </div>
    </div>
  </div>
</template>

<style scoped>
.welcome-banner {
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%);
  color: white;
  padding: 2.5rem;
  border-radius: 1rem;
  margin-bottom: 2.5rem;
  box-shadow: 0 10px 15px -3px rgba(42, 157, 143, 0.2);
}

.welcome-banner h2 {
  font-family: var(--font-heading);
  font-size: 2rem;
  margin-bottom: 0.5rem;
}

.welcome-banner p {
  font-size: 1.1rem;
  opacity: 0.9;
  max-width: 600px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}

.stat-card {
  background: white;
  border-radius: 1rem;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  transition: transform 0.2s, box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.message-icon {
  background-color: #e0f2fe;
  color: #0284c7;
}

.section-icon {
  background-color: #dcfce7;
  color: #16a34a;
}

.stat-content h3 {
  font-size: 1rem;
  color: #64748b;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 800;
  color: #0f172a;
  font-family: var(--font-heading);
  line-height: 1;
  margin-bottom: 1.5rem;
}

.stat-link {
  margin-top: auto;
  color: var(--color-primary);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.95rem;
  display: flex;
  align-items: center;
}

.stat-link:hover {
  color: var(--color-primary-dark);
  text-decoration: underline;
}

.loading-state {
  text-align: center;
  padding: 3rem;
  color: #64748b;
  font-weight: 600;
}
</style>
