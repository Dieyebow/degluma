<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const messages = ref([])
const loading = ref(true)
const errorMsg = ref('')

const selectedMessage = ref(null)
const showModal = ref(false)

const openDetails = (msg) => {
  selectedMessage.value = msg
  showModal.value = true
}

const closeDetails = () => {
  showModal.value = false
  selectedMessage.value = null
}

const parseMessage = (text) => {
  if (!text) return { description: '' };
  
  const expertMatch = text.match(/\[Expert:\s*([^\]]+)\]/);
  const objectMatch = text.match(/\[Objet:\s*([^\]]+)\]/);
  const prefMatch = text.match(/Préf:\s*([^\n]+)/);
  
  let description = text;
  if (text.includes('Description:\n')) {
    description = text.split('Description:\n')[1];
  }

  return {
    expert: expertMatch ? expertMatch[1] : null,
    object: objectMatch ? objectMatch[1] : null,
    pref: prefMatch ? prefMatch[1] : null,
    description: description || text
  };
}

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
          <tr v-for="msg in messages" :key="msg.id" @click="openDetails(msg)" class="clickable-row">
            <td class="date-col">{{ formatDate(msg.createdAt) }}</td>
            <td class="name-col">{{ msg.name }}</td>
            <td class="contact-col">
              <a :href="'https://wa.me/' + msg.email.replace(/\s+/g, '')" target="_blank" class="whatsapp-link" v-if="msg.message.includes('WhatsApp')" @click.stop>
                {{ msg.email }} ↗
              </a>
              <span v-else>{{ msg.email }}</span>
            </td>
            <td class="message-col">
              <div class="message-content truncate">{{ msg.message }}</div>
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Details Modal -->
      <div v-if="showModal" class="modal-backdrop" @click="closeDetails">
        <div class="modal-card" @click.stop>
          <div class="modal-header">
            <h3>Détails de la demande</h3>
            <button @click="closeDetails" class="close-btn">&times;</button>
          </div>
          <div class="modal-body" v-if="selectedMessage">
            <div class="detail-row">
              <div class="detail-group">
                <label>Date</label>
                <p>{{ formatDate(selectedMessage.createdAt) }}</p>
              </div>
              <div class="detail-group">
                <label>Nom / Initiales</label>
                <p><strong>{{ selectedMessage.name }}</strong></p>
              </div>
              <div class="detail-group">
                <label>Contact</label>
                <p>{{ selectedMessage.email }}</p>
              </div>
            </div>

            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 1.5rem 0;" />

            <!-- Structured View -->
            <div class="parsed-details">
              <div class="detail-group" v-if="parseMessage(selectedMessage.message).expert">
                <label>Expert souhaité</label>
                <div class="badge expert">{{ parseMessage(selectedMessage.message).expert }}</div>
              </div>
              <div class="detail-group" v-if="parseMessage(selectedMessage.message).object">
                <label>Objet de la demande</label>
                <p>{{ parseMessage(selectedMessage.message).object }}</p>
              </div>
              <div class="detail-group" v-if="parseMessage(selectedMessage.message).pref">
                <label>Contact préféré</label>
                <div class="badge pref">{{ parseMessage(selectedMessage.message).pref }}</div>
              </div>
              
              <div class="detail-group full-width" style="margin-top: 1rem;">
                <label>Message / Description</label>
                <div class="description-view">
                  {{ parseMessage(selectedMessage.message).description }}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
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

.clickable-row {
  cursor: pointer;
}

.clickable-row:hover {
  background-color: #f1f5f9 !important;
}

.message-content.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 250px;
}

/* Details Modal */
.modal-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 999;
}

.modal-card {
  background: white;
  width: 100%;
  max-width: 850px; /* Enlarget size */
  max-height: 85vh;
  border-radius: 1.5rem;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  border: 1px solid #e2e8f0;
}

@keyframes slideUp {
  from { transform: translateY(30px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.modal-header {
  padding: 1.5rem 2rem;
  background-color: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.modal-header h3 {
  font-size: 1.4rem;
  font-weight: 800;
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  margin: 0;
}

.close-btn {
  background: #f1f5f9;
  border: none;
  font-size: 1.25rem;
  color: #64748b;
  cursor: pointer;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.close-btn:hover {
  background-color: #e2e8f0;
  color: #0f172a;
}

.modal-body {
  padding: 2rem;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.detail-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1.5rem;
  background: #f8fafc;
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
}

.detail-group label {
  display: block;
  font-size: 0.8rem;
  font-weight: 700;
  color: #475569;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 0.4rem;
}

.detail-group p {
  margin: 0;
  color: #0f172a;
  font-size: 1rem;
}

.parsed-details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.badge {
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  font-weight: 600;
  margin-top: 0.15rem;
  background-color: #eaf2ed; 
  color: #4A7C59; 
  border: 1px solid #d1e2d6;
}

.description-view {
  background: #ffffff;
  padding: 1.5rem;
  border-radius: 1rem;
  border: 1px solid #e2e8f0;
  box-shadow: inset 0 2px 4px 0 rgba(0, 0, 0, 0.02);
  white-space: pre-wrap;
  color: #1e293b;
  font-size: 1rem;
  line-height: 1.6;
  max-height: 350px;
  overflow-y: auto;
}
</style>
