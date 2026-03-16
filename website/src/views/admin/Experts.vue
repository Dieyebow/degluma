<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const experts = ref([])
const loading = ref(true)
const errorMsg = ref('')
const successMsg = ref('')

const showModal = ref(false)
const isEditing = ref(false)
const currentExpert = ref({ id: null, title: '', desc: '', icon: '', isEnabled: true })

const fetchExperts = async () => {
  try {
    const response = await axios.get('/api/admin/experts')
    experts.value = response.data
  } catch (err) {
    console.error("Failed to load experts:", err)
    errorMsg.value = "Impossible de charger les experts."
  } finally {
    loading.value = false
  }
}

const openAddModal = () => {
  isEditing.value = false
  currentExpert.value = { id: null, title: '', desc: '', icon: '', isEnabled: true }
  showModal.value = true
}

const openEditModal = (expert) => {
  isEditing.value = true
  currentExpert.value = { ...expert }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  currentExpert.value = { id: null, title: '', desc: '', icon: '', isEnabled: true }
}

const saveExpert = async () => {
  if (!currentExpert.value.title || !currentExpert.value.desc) {
    alert("Veuillez remplir le titre et la description.")
    return
  }

  try {
    if (isEditing.value) {
      await axios.put(`/api/admin/experts/${currentExpert.value.id}`, currentExpert.value)
      successMsg.value = "Expert mis à jour avec succès."
    } else {
      await axios.post('/api/admin/experts', currentExpert.value)
      successMsg.value = "Expert ajouté avec succès."
    }
    
    closeModal()
    fetchExperts()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (err) {
    console.error("Save failed:", err)
    alert("Erreur lors de la sauvegarde.")
  }
}

const deleteExpert = async (id) => {
  if (!confirm("Êtes-vous sûr de vouloir supprimer cet expert ?")) return

  try {
    await axios.delete(`/api/admin/experts/${id}`)
    successMsg.value = "Expert supprimé."
    fetchExperts()
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (err) {
    console.error("Delete failed:", err)
    alert("Erreur lors de la suppression.")
  }
}

const toggleStatus = async (expert) => {
  try {
    const updatedStatus = !expert.isEnabled;
    await axios.put(`/api/admin/experts/${expert.id}`, {
      ...expert,
      isEnabled: updatedStatus
    });
    expert.isEnabled = updatedStatus; // Reactive update
  } catch (err) {
    console.error("Failed to toggle status:", err)
  }
}

onMounted(() => {
  fetchExperts()
})
</script>

<template>
  <div class="experts-view">
    <div class="page-header">
      <div>
        <h2>Réseau d'Experts</h2>
        <p>Gérez la liste des spécialistes affichés sur le site (Carousel, Formulaires).</p>
      </div>
      <button @click="openAddModal" class="btn-primary">
        + Ajouter un Expert
      </button>
    </div>

    <div v-if="successMsg" class="alert alert-success">{{ successMsg }}</div>

    <div v-if="loading" class="loading-state">
      Chargement des experts...
    </div>

    <div v-else-if="errorMsg" class="error-state">
      {{ errorMsg }}
    </div>

    <div v-else-if="experts.length === 0" class="empty-state">
      Aucun expert enregistré pour le moment.
    </div>

    <div v-else class="table-container">
      <table class="data-table">
        <thead>
          <tr>
            <th>Statut</th>
            <th>Titre / Spécialité</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="expert in experts" :key="expert.id">
            <td class="status-col">
              <label class="switch">
                <input type="checkbox" :checked="expert.isEnabled" @change="toggleStatus(expert)">
                <span class="slider round"></span>
              </label>
            </td>
            <td class="title-col"><strong>{{ expert.title }}</strong></td>
            <td class="desc-col">{{ expert.desc }}</td>
            <td class="actions-col">
              <button @click="openEditModal(expert)" class="btn-action edit">Modifier</button>
              <button @click="deleteExpert(expert.id)" class="btn-action delete">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal Form -->
    <div v-if="showModal" class="modal-backdrop">
      <div class="modal-card">
        <div class="modal-header">
          <h3>{{ isEditing ? 'Modifier l\'Expert' : 'Ajouter un Expert' }}</h3>
          <button @click="closeModal" class="close-btn">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label>Titre / Spécialité</label>
            <input v-model="currentExpert.title" placeholder="ex: Psychologues" class="form-input" />
          </div>
          <div class="form-group">
            <label>Description (Aide courte)</label>
            <textarea v-model="currentExpert.desc" placeholder="Soutien émotionnel et santé mentale..." class="form-textarea" rows="3"></textarea>
          </div>
          <div class="form-group">
            <label>Code SVG Icône (Optionnel)</label>
            <textarea v-model="currentExpert.icon" placeholder="<svg>...</svg>" class="form-textarea" rows="4" style="font-family: monospace; font-size: 0.8rem;"></textarea>
            <small style="color: #64748b">Laissez vide pour utiliser l'icône par défaut.</small>
          </div>
          <div class="form-group checkbox-group">
            <input type="checkbox" id="isEnabled" v-model="currentExpert.isEnabled" />
            <label for="isEnabled">Activer cet expert sur le site</label>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="closeModal" class="btn-secondary">Annuler</button>
          <button @click="saveExpert" class="btn-primary">Sauvegarder</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.btn-primary {
  background-color: var(--color-primary);
  color: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
}

.alert {
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.alert-success {
  background-color: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.table-container {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #f1f5f9;
  overflow-x: auto;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table th,
.data-table td {
  padding: 1.25rem 1.5rem;
  border-bottom: 1px solid #f1f5f9;
}

.data-table th {
  background-color: #f8fafc;
  font-weight: 600;
  color: #475569;
  font-size: 0.85rem;
  text-transform: uppercase;
}

.status-col { width: 80px; text-align: center; }
.title-col { min-width: 180px; color: #0f172a; }
.desc-col { max-width: 400px; color: #475569; }
.actions-col { width: 180px; }

.btn-action {
  padding: 0.4rem 0.8rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  margin-right: 0.5rem;
}

.btn-action.edit { background-color: #e0f2fe; color: #0369a1; }
.btn-action.delete { background-color: #fee2e2; color: #b91c1c; }

/* Switch for Status */
.switch { position: relative; display: inline-block; width: 40px; height: 20px; }
.switch input { opacity: 0; width: 0; height: 0; }
.slider { position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #ccc; transition: .4s; border-radius: 20px; }
.slider:before { position: absolute; content: ""; height: 16px; width: 16px; left: 2px; bottom: 2px; background-color: white; transition: .4s; border-radius: 50%; }
input:checked + .slider { background-color: #10b981; }
input:checked + .slider:before { transform: translateX(20px); }

/* Modals */
.modal-backdrop {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;
}
.modal-card {
  background: white; border-radius: 1rem; width: 500px; max-width: 90%;
  box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1); display: flex; flex-direction: column;
}
.modal-header { padding: 1.5rem; border-bottom: 1px solid #e2e8f0; display: flex; justify-content: space-between; align-items: center; }
.modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
.modal-footer { padding: 1.5rem; border-top: 1px solid #e2e8f0; display: flex; justify-content: flex-end; gap: 0.75rem; }

.form-group { display: flex; flex-direction: column; gap: 0.5rem; }
.form-input, .form-textarea { padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 1rem; }
.checkbox-group { flex-direction: row; align-items: center; gap: 0.5rem; }

.btn-secondary { background: #e2e8f0; color: #475569; border: none; padding: 0.75rem 1rem; border-radius: 8px; cursor: pointer; }

.loading-state, .error-state, .empty-state { text-align: center; padding: 4rem 2rem; background: white; border-radius: 1rem; color: #64748b; }
.close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; }
</style>
