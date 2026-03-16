<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const sections = ref([])
const loading = ref(true)
const errorMsg = ref('')
const successMsg = ref('')

// Simple form state for editing
const editingId = ref(null)
const editForm = ref({
  isActive: true,
  order: 0,
  content: {}
})

const availableExperts = ref([])
const selectedExpertId = ref('')

const fetchAvailableExperts = async () => {
  try {
    const response = await axios.get('/api/admin/experts')
    availableExperts.value = response.data
  } catch (err) {
    console.error("Failed to fetch available experts:", err)
  }
}

const getImageUrl = (name) => {
  if (!name) return '';
  if (name.startsWith('http') || name.startsWith('/')) return name;
  return new URL(`../../assets/images/teams/${name}`, import.meta.url).href;
}

const addMember = () => {
  if (!editForm.value.content.members) editForm.value.content.members = [];
  editForm.value.content.members.push({ name: '', role: '', image: '', bio: '' });
}

const addExpert = () => {
  if (!selectedExpertId.value) {
    alert("Veuillez sélectionner un expert.");
    return;
  }
  
  const expert = availableExperts.value.find(e => e.id === parseInt(selectedExpertId.value, 10));
  if (!expert) return;

  if (!editForm.value.content.experts) editForm.value.content.experts = [];
  
  // Prevent duplicate adds
  if (editForm.value.content.experts.some(e => e.id === expert.id || e.title === expert.title)) {
      alert("Cet expert figure déjà dans la liste.");
      return;
  }

  editForm.value.content.experts.push({
    id: expert.id,
    title: expert.title,
    desc: expert.desc,
    icon: expert.icon
  });
  
  selectedExpertId.value = ''; // Reset
}

const removeExpert = (index) => {
  editForm.value.content.experts.splice(index, 1);
}

const fetchSections = async () => {
  try {
    const token = localStorage.getItem('adminToken')
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    }
    
    const response = await axios.get('/api/admin/sections?page=home')
    sections.value = response.data
  } catch (err) {
    console.error("Failed to load sections:", err)
    errorMsg.value = "Impossible de charger les sections. (Erreur: " + (err.response ? err.response.status : 'Réseau') + ")"
  } finally {
    loading.value = false
  }
}

const startEdit = (section) => {
  editingId.value = section.id
  editForm.value = {
    isActive: section.isActive,
    order: section.order,
    content: { ...section.content } // Keep as object
  }
  successMsg.value = ''
  errorMsg.value = ''
}

const cancelEdit = () => {
  editingId.value = null
  successMsg.value = ''
  errorMsg.value = ''
}

const moveSection = async (index, direction) => {
  const current = sections.value[index];
  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  const target = sections.value[targetIndex];

  if (!target) return;

  const tempOrder = current.order;
  current.order = target.order;
  target.order = tempOrder;

  try {
    await Promise.all([
      axios.put(`/api/sections/${current.id}`, { order: current.order }),
      axios.put(`/api/sections/${target.id}`, { order: target.order })
    ]);
    sections.value.sort((a, b) => a.order - b.order);
  } catch (err) {
    console.error("Failed to reorder sections:", err);
    errorMsg.value = "Erreur lors du changement d'ordre.";
  }
}

const handleFileUpload = async (event, fieldName, index = null) => {
  const file = event.target.files[0]
  if (!file) return;

  const formData = new FormData()
  formData.append('image', file)

  try {
    const res = await axios.post('/api/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    
    if (index !== null) {
      editForm.value.content[fieldName][index].image = res.data.imageUrl;
    } else {
      editForm.value.content[fieldName] = res.data.imageUrl;
    }
  } catch (err) {
    console.error("Image upload failed:", err)
    errorMsg.value = "Échec du téléchargement de l'image."
  }
}

const saveSection = async (section) => {
  try {
    const payload = {
      ...section,
      isActive: editForm.value.isActive,
      order: parseInt(editForm.value.order, 10),
      content: editForm.value.content
    }

    await axios.put(`/api/sections/${section.id}`, payload)
    
    successMsg.value = `Section "${section.name}" mise à jour avec succès.`
    editingId.value = null
    fetchSections() // Refresh list
    
    setTimeout(() => { successMsg.value = '' }, 3000)
  } catch (err) {
    console.error("Failed to save section:", err)
    errorMsg.value = "Erreur lors de la sauvegarde."
  }
}

const formatComponentType = (type) => {
  const map = {
    'Hero': 'En-tête Principal',
    'Impact': 'Statistiques & Impact',
    'Team': 'Équipe',
    'Experts': 'Réseau d\'Experts',
  }
  return map[type] || type
}

onMounted(() => {
  fetchSections()
  fetchAvailableExperts()
})
</script>

<template>
  <div class="sections-view">
    <div class="page-header">
      <h2>Pages & Contenu Dynamique</h2>
      <p>Gérez l'ordre et le contenu des sections de votre page d'accueil. Attention: le contenu doit respecter le format technique JSON.</p>
    </div>

    <!-- Feedback Banners -->
    <div v-if="successMsg" class="alert alert-success">{{ successMsg }}</div>
    <div v-if="errorMsg" class="alert alert-error">{{ errorMsg }}</div>

    <div v-if="loading" class="loading-state">
      Chargement du contenu...
    </div>

    <div v-else class="sections-list">
      <div v-for="(section, idx) in sections" :key="section.id" class="section-card" :class="{ 'is-inactive': !section.isActive }">
        
        <!-- View Mode -->
        <div v-if="editingId !== section.id" class="section-view-mode">
          <div class="section-info">
            <div class="drag-handle">
              <button @click="moveSection(idx, 'up')" :disabled="idx === 0 || loading" class="btn-order" title="Monter">▲</button>
              <button @click="moveSection(idx, 'down')" :disabled="idx === sections.length - 1 || loading" class="btn-order" title="Descendre">▼</button>
            </div>
            
            <div class="details">
              <div class="header-row">
                <h3>{{ formatComponentType(section.type) }}</h3>
                <span class="badge badge-outline">Ordre: {{ section.order }}</span>
                <span class="badge" :class="section.isActive ? 'badge-active' : 'badge-inactive'">
                  {{ section.isActive ? 'Visible' : 'Masqué' }}
                </span>
              </div>
              <p class="section-id">ID Technique: {{ section.name }} / Composant Vue: {{ section.type }}</p>
            </div>
          </div>
          
          <div class="section-actions">
            <button @click="startEdit(section)" class="btn-edit">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
              Modifier
            </button>
          </div>
        </div>

        <!-- Edit Mode -->
        <div v-else class="section-edit-mode">
          <div class="edit-header">
            <h3>Modification avancée : {{ formatComponentType(section.type) }}</h3>
          </div>
          
          <div class="edit-grid">
            <div class="form-group flex-group">
              <label>
                <input type="checkbox" v-model="editForm.isActive" />
                Section visible publiquement
              </label>
            </div>
            
            <div class="form-group">
              <label>Ordre d'affichage (Plus c'est petit, plus c'est haut)</label>
              <input type="number" v-model="editForm.order" class="form-input" />
            </div>
          </div>

          <!-- Structured Form Editors based on Section Type -->
          <!-- Header Section -->
          <div v-if="section.type === 'Header'" class="form-editor">
            <div class="form-group">
              <label>Logo du site</label>
              <input type="file" @change="handleFileUpload($event, 'logoUrl')" class="form-input" />
              <!-- Show fallback image preview if empty -->
              <img :src="editForm.content.logoUrl || '/degluma-logo-final.png'" class="image-preview" />
            </div>
            <div class="form-group">
              <label>Texte Bouton CTA ("Besoin d'aide ?")</label>
              <input v-model="editForm.content.ctaText" class="form-input" />
            </div>
            <div class="form-group">
              <label>Lien Bouton CTA</label>
              <input v-model="editForm.content.ctaLink" class="form-input" />
            </div>
            
            <h4>Liens du Menu</h4>
            <div v-for="(item, index) in editForm.content.menuItems" :key="index" class="form-sub-item">
              <div style="display: flex; gap: 1rem; margin-bottom: 0.5rem;">
                <input v-model="item.name" placeholder="Nom du lien" class="form-input" />
                <input v-model="item.href" placeholder="Lien (#anchor)" class="form-input" />
              </div>
            </div>
          </div>

          <div v-else-if="section.type === 'Hero'" class="form-editor">
            <div class="form-group">
              <label>Titre principal</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Sous-titre (Eyebrow)</label>
              <input v-model="editForm.content.subtitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="editForm.content.description" class="form-textarea" rows="4"></textarea>
            </div>
            <div class="form-group">
              <label>Texte Bouton Principal</label>
              <input v-model="editForm.content.primaryButtonText" class="form-input" />
            </div>
            <div class="form-group">
              <label>Lien Bouton Principal</label>
              <input v-model="editForm.content.primaryButtonLink" class="form-input" />
            </div>
            <div class="form-group">
              <label>Image Principale</label>
              <input type="file" @change="handleFileUpload($event, 'imageUrl')" class="form-input" />
              <img :src="editForm.content.imageUrl || '/image-gen (18).png'" class="image-preview" />
            </div>
            <div class="form-group">
              <label>Image Secondaire (Superposée)</label>
              <input type="file" @change="handleFileUpload($event, 'imageSubUrl')" class="form-input" />
              <img :src="editForm.content.imageSubUrl || '/image-gen (10).png'" class="image-preview" />
            </div>
          </div>

          <!-- Impact Section -->
          <div v-else-if="section.type === 'Impact'" class="form-editor">
            <div class="form-group">
              <label>Titre</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Sous-titre</label>
              <input v-model="editForm.content.subtitle" class="form-input" />
            </div>
            <!-- Loop through stats -->
            <div v-for="(stat, index) in editForm.content.stats" :key="index" class="form-sub-item">
              <h4>Statistique {{ index + 1 }}</h4>
              <input v-model="stat.number" placeholder="Nombre (ex: 10k)" class="form-input" style="margin-bottom: 0.5rem" />
              <input v-model="stat.label" placeholder="Texte (ex: Utilisateurs)" class="form-input" />
            </div>
          </div>

          <!-- Team Section -->
          <div v-else-if="section.type === 'Team'" class="form-editor">
            <div class="form-group">
              <label>Titre de la Section (H2)</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Sous-titre (Eyebrow)</label>
              <input v-model="editForm.content.subtitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="editForm.content.description" class="form-textarea" rows="2"></textarea>
            </div>
            <!-- Loop through members -->
            <h4>Membres de l'Équipe</h4>
            <div v-for="(member, index) in editForm.content.members" :key="'member-' + index" class="form-sub-item card-editor">
              <h4>Membre {{ index + 1 }}</h4>
              <input v-model="member.name" placeholder="Nom" class="form-input" style="margin-bottom: 0.5rem" />
              <input v-model="member.role" placeholder="Rôle" class="form-input" style="margin-bottom: 0.5rem" />
              <div class="file-upload">
                 <label>Photo</label>
                 <input type="file" @change="handleFileUpload($event, 'members', index)" class="form-input" style="margin-bottom: 0.5rem" />
                 <img :src="getImageUrl(member.image)" v-if="member.image" class="image-preview" style="max-width: 80px; border-radius: 50%;" />
              </div>
            </div>
            <button type="button" @click="addMember" class="btn-edit btn-sm" style="margin-bottom: 2rem;">+ Ajouter un membre</button>
          </div>

          <!-- Experts Section -->
          <div v-else-if="section.type === 'Experts'" class="form-editor">
            <div class="form-group">
              <label>Titre Bannière Experts</label>
              <input v-model="editForm.content.expertsTitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Sous-titre Bannière Experts (Eyebrow)</label>
              <input v-model="editForm.content.expertsSubtitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description Bannière</label>
              <textarea v-model="editForm.content.expertsDescription" class="form-textarea" rows="2"></textarea>
            </div>
            
            <div style="margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eee;">
              <h4>Gestion des Experts Affichés</h4>
              <p style="color: #64748b; font-size: 0.9rem; margin-bottom: 1rem;">Sélectionnez les experts à faire défiler dans la bannière d'accueil.</p>
              
              <div class="experts-list-manager" style="margin-bottom: 1.5rem;">
                <!-- Table for selected items -->
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 1.5rem;" v-if="editForm.content.experts && editForm.content.experts.length > 0">
                  <thead style="background: #f8fafc; text-align: left;">
                    <tr>
                      <th style="padding: 0.75rem; font-size: 0.85rem;">Spécialité</th>
                      <th style="padding: 0.75rem; text-align: right; font-size: 0.85rem;">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(exp, index) in editForm.content.experts" :key="'sel-' + index" style="border-bottom: 1px solid #f1f5f9;">
                      <td style="padding: 0.75rem;"><strong>{{ exp.title }}</strong></td>
                      <td style="padding: 0.75rem; text-align: right;">
                        <button type="button" @click="removeExpert(index)" style="background: #fee2e2; color: #ef4444; border: none; border-radius: 4px; padding: 0.25rem 0.5rem; cursor: pointer; font-size: 0.8rem; font-weight: 600;">
                          Retirer
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div v-else style="padding: 1rem; background: #fffbeb; color: #d97706; border: 1px solid #fef3c7; border-radius: 8px; margin-bottom: 1.5rem; font-size: 0.9rem;">
                  Aucun expert n'est sélectionné pour l'affichage actuellement.
                </div>

                <!-- Select Box to add more -->
                <div class="add-expert-picker" style="display: flex; gap: 0.5rem;">
                  <select v-model="selectedExpertId" style="flex-grow: 1; padding: 0.75rem; border: 1px solid #cbd5e1; border-radius: 8px; background: white; font-size: 0.95rem;">
                    <option value="" disabled>-- Sélectionner un expert à ajouter --</option>
                    <option v-for="expert in availableExperts" :key="expert.id" :value="expert.id">
                      {{ expert.title }} {{ expert.isEnabled ? '' : '(Désactivé)' }}
                    </option>
                  </select>
                  <button type="button" @click="addExpert" style="padding: 0.75rem 1.25rem; background: var(--color-primary); color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: 600;">
                    Ajouter
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- About Section -->
          <div v-else-if="section.type === 'About'" class="form-editor">
            <div class="form-group">
              <label>Surtitre (Eyebrow)</label>
              <input v-model="editForm.content.eyebrow" class="form-input" />
            </div>
            <div class="form-group">
              <label>Titre principal (HTML accepté)</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description 1</label>
              <textarea v-model="editForm.content.description1" class="form-textarea" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Description 2</label>
              <textarea v-model="editForm.content.description2" class="form-textarea" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Titre Mission</label>
              <input v-model="editForm.content.missionTitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Texte Mission</label>
              <input v-model="editForm.content.missionText" class="form-input" />
            </div>
            <div class="form-group">
              <label>Photo principale</label>
              <input type="file" @change="handleFileUpload($event, 'imageUrl')" class="form-input" />
              <!-- Show fallback image preview if empty -->
              <img :src="editForm.content.imageUrl || '/image-gen-7.png'" class="image-preview" />
            </div>
          </div>

          <!-- Services Section -->
          <div v-else-if="section.type === 'Services'" class="form-editor">
            <div class="form-group">
              <label>Surtitre (Eyebrow)</label>
              <input v-model="editForm.content.eyebrow" class="form-input" />
            </div>
            <div class="form-group">
              <label>Titre principal</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="editForm.content.description" class="form-textarea" rows="3"></textarea>
            </div>
            <!-- Loop through services -->
            <div v-for="(service, index) in editForm.content.services" :key="index" class="form-sub-item">
              <h4>Service {{ index + 1 }}</h4>
              <input v-model="service.title" placeholder="Titre" class="form-input" style="margin-bottom: 0.5rem" />
              <textarea v-model="service.description" placeholder="Description" class="form-textarea" rows="2" style="margin-bottom: 0.5rem"></textarea>
            </div>
          </div>

          <!-- RemoteSupport Section -->
          <div v-else-if="section.type === 'RemoteSupport'" class="form-editor">
            <div class="form-group">
              <label>Titre principal</label>
              <input v-model="editForm.content.title" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="editForm.content.description" class="form-textarea" rows="3"></textarea>
            </div>
            <!-- Loop through benefits -->
            <div v-for="(benefit, index) in editForm.content.benefits" :key="index" class="form-sub-item">
              <h4>Bénéfice {{ index + 1 }}</h4>
              <input v-model="benefit.title" placeholder="Titre" class="form-input" style="margin-bottom: 0.5rem" />
              <input v-model="benefit.description" placeholder="Description" class="form-input" />
            </div>
            <div class="form-group">
              <label>Image d'illustration</label>
              <input type="file" @change="handleFileUpload($event, 'imageUrl')" class="form-input" />
              <!-- Show fallback image preview if empty -->
              <img :src="editForm.content.imageUrl || '/remote-support.png'" class="image-preview" />
            </div>
          </div>
          <!-- Contact Section -->
          <div v-else-if="section.type === 'Contact'" class="form-editor">
            <div class="form-group">
              <label>Titre Panel</label>
              <input v-model="editForm.content.panelTitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description Panel</label>
              <textarea v-model="editForm.content.panelDesc" class="form-textarea" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Téléphone</label>
              <input v-model="editForm.content.phone" class="form-input" />
            </div>
            <div class="form-group">
              <label>WhatsApp</label>
              <input v-model="editForm.content.whatsapp" class="form-input" />
            </div>
            <div class="form-group">
              <label>Titre Sécurité</label>
              <input v-model="editForm.content.securityTitle" class="form-input" />
            </div>
            <div class="form-group">
              <label>Description Sécurité</label>
              <textarea v-model="editForm.content.securityDesc" class="form-textarea" rows="2"></textarea>
            </div>
          </div>

          <!-- Footer Section -->
          <div v-else-if="section.type === 'Footer'" class="form-editor">
            <div class="form-group">
              <label>Description</label>
              <textarea v-model="editForm.content.description" class="form-textarea" rows="3"></textarea>
            </div>
            <div class="form-group">
              <label>Téléphone 1</label>
              <input v-model="editForm.content.phone1" class="form-input" />
            </div>
            <div class="form-group">
              <label>Téléphone 2</label>
              <input v-model="editForm.content.phone2" class="form-input" />
            </div>
            <div class="form-group">
              <label>Email</label>
              <input v-model="editForm.content.email" class="form-input" />
            </div>
            <div class="form-group">
              <label>Localisation</label>
              <input v-model="editForm.content.location" class="form-input" />
            </div>
            <div class="form-group">
              <label>Texte Social</label>
              <input v-model="editForm.content.socialText" class="form-input" />
            </div>
            <div class="form-group">
              <label>Copyright</label>
              <input v-model="editForm.content.copyright" class="form-input" />
            </div>
          </div>
          <!-- Fallback -->
          <div v-else class="form-group">
            <label>Contenu des textes (Format JSON brut - Fallback)</label>
            <textarea 
              v-model="editForm.content" 
              class="form-textarea json-editor"
              rows="15"
              spellcheck="false"
            ></textarea>
          </div>

          <div class="edit-actions">
            <button @click="cancelEdit" class="btn-cancel">Annuler</button>
            <button @click="saveSection(section)" class="btn-save">Enregistrer les modifications</button>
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

.alert {
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
  font-weight: 600;
}

.alert-success {
  background-color: #dcfce7;
  color: #16a34a;
  border: 1px solid #bbf7d0;
}

.alert-error {
  background-color: #fee2e2;
  color: #ef4444;
  border: 1px solid #fecaca;
}

.sections-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.section-card {
  background: white;
  border-radius: 1rem;
  box-shadow: 0 2px 4px -1px rgba(0, 0, 0, 0.05);
  border: 1px solid #e2e8f0;
  transition: all 0.2s;
}

.section-card.is-inactive {
  background-color: #f8fafc;
  opacity: 0.8;
}

/* View Mode */
.section-view-mode {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.5rem;
}

.section-info {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.drag-handle {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.btn-order {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #64748b;
  font-size: 0.75rem;
  transition: all 0.2s;
  padding: 0;
}

.btn-order:hover:not(:disabled) {
  background: #f8fafc;
  border-color: var(--color-primary-light);
  color: var(--color-primary);
}

.btn-order:disabled {
  opacity: 0.3;
  cursor: not-allowed;
}

.header-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 0.25rem;
}

.header-row h3 {
  font-size: 1.15rem;
  font-weight: 700;
  color: #0f172a;
  margin: 0;
}

.section-id {
  font-family: monospace;
  font-size: 0.85rem;
  color: #94a3b8;
  margin: 0;
}

.badge {
  font-size: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: 12px;
  font-weight: 600;
}

.badge-outline {
  background-color: transparent;
  border: 1px solid #cbd5e1;
  color: #64748b;
}

.badge-active {
  background-color: #dcfce7;
  color: #16a34a;
}

.badge-inactive {
  background-color: #f1f5f9;
  color: #64748b;
}

.btn-edit {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  background-color: white;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  color: #475569;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-edit:hover {
  background-color: #f8fafc;
  border-color: #94a3b8;
  color: #0f172a;
}

/* Edit Mode */
.section-edit-mode {
  padding: 2rem;
  background-color: #f8fafc;
  border-radius: 1rem;
}

.edit-header {
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.edit-header h3 {
  color: var(--color-primary-dark);
  font-size: 1.25rem;
}

.edit-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
}

.flex-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
}

.help-text {
  font-size: 0.85rem;
  color: #64748b;
  margin-bottom: 0.5rem;
}

.form-input, .form-textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 1rem;
  font-family: inherit;
}

.json-editor {
  font-family: 'Monaco', 'Consolas', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
  background-color: #1e293b;
  color: #e2e8f0;
  border-color: #0f172a;
}

.json-editor:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.edit-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 1.5rem;
}

.btn-cancel, .btn-save {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

.btn-cancel {
  background-color: white;
  border: 1px solid #cbd5e1;
  color: #475569;
}

.btn-cancel:hover {
  background-color: #f1f5f9;
}

.btn-save {
  background-color: var(--color-primary);
  border: none;
  color: white;
}

.btn-save:hover {
  background-color: var(--color-primary-dark);
}

.loading-state {
  text-align: center;
  padding: 3rem;
  color: #64748b;
  font-weight: 600;
}

/* Structured Form Editor Styles */
.form-editor {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin-top: 1rem;
}

.form-sub-item {
  background: #f8fafc;
  padding: 1.25rem;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin-top: 1rem;
}

.form-sub-item h4 {
  margin-top: 0;
  margin-bottom: 0.75rem;
  font-size: 0.95rem;
  color: var(--color-primary-dark);
}

.image-preview {
  margin-top: 0.5rem;
  max-width: 150px;
  max-height: 120px;
  border-radius: 6px;
  object-fit: cover;
  border: 1px solid #cbd5e1;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);
}

.file-upload {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 0.5rem;
}
</style>
