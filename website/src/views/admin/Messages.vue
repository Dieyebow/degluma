<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const messages = ref([])
const loading = ref(true)
const errorMsg = ref('')

const fetchMessages = async () => {
  try {
    const response = await axios.get('/api/contact')
    messages.value = response.data
  } catch (err) {
    console.error("Failed to load messages:", err)
    errorMsg.value = "Impossible de charger les messages."
  } finally {
    loading.value = false
  }
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(() => {
  fetchMessages()
})
</script>

<template>
  <div class="messages-view">
    <div class="page-header">
      <h2>Demandes de Contact</h2>
      <p>Retrouvez ici toutes les demandes soumises via le formulaire du site.</p>
    </div>

    <div v-if="loading" class="loading-state">
      Chargement des messages...
    </div>

    <div v-else-if="errorMsg" class="error-state">
      {{ errorMsg }}
    </div>

    <div v-else-if="messages.length === 0" class="empty-state">
      Aucun message reçu pour le moment.
    </div>

    <div v-else class="messages-table-container">
      <table class="messages-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Nom / Initiales</th>
            <th>Téléphone (Email/WhatsApp)</th>
            <th>Message & Détails</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="msg in messages" :key="msg.id">
            <td class="date-col">{{ formatDate(msg.createdAt) }}</td>
            <td class="name-col">{{ msg.name }}</td>
            <td class="contact-col">
              <a :href="'https://wa.me/' + msg.email.replace(/\s+/g, '')" target="_blank" class="whatsapp-link" v-if="msg.message.includes('WhatsApp')">
                {{ msg.email }} ↗
              </a>
              <span v-else>{{ msg.email }}</span>
            </td>
            <td class="message-col">
              <div class="message-content">{{ msg.message }}</div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}

.page-header h2 {
  font-family: var(--font-heading);
  font-size: 1.8rem;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
}

.page-header p {
  color: #64748b;
  font-size: 1rem;
}

.messages-table-container {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  overflow-x: auto;
}

.messages-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.messages-table th,
.messages-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
}

.messages-table th {
  background-color: #f8fafc;
  font-weight: 600;
  color: #475569;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.messages-table tbody tr {
  transition: background-color 0.2s;
}

.messages-table tbody tr:hover {
  background-color: #f8fafc;
}

.date-col {
  white-space: nowrap;
  color: #64748b;
  font-size: 0.9rem;
}

.name-col {
  font-weight: 600;
  color: #0f172a;
}

.whatsapp-link {
  color: #16a34a; /* WhatsApp Green */
  text-decoration: none;
  font-weight: 600;
}

.whatsapp-link:hover {
  text-decoration: underline;
}

.message-col {
  max-width: 400px;
}

.message-content {
  font-size: 0.95rem;
  color: #334155;
  line-height: 1.5;
  white-space: pre-wrap; /* Preserve newlines if any */
}

.loading-state, .error-state, .empty-state {
  text-align: center;
  padding: 4rem 2rem;
  background: white;
  border-radius: 1rem;
  border: 1px solid #f1f5f9;
  color: #64748b;
  font-size: 1.1rem;
}

.error-state {
  color: #ef4444;
  background: #fef2f2;
}
</style>
