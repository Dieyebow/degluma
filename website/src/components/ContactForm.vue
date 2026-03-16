<script setup>
import { ref, watch, defineProps, onMounted } from 'vue';
import { store } from '../store';
import axios from 'axios';

const props = defineProps({
  data: {
    type: Object,
    default: () => ({
      panelTitle: "Parlons-en.",
      panelDesc: "Remplissez ce formulaire. C'est le premier pas vers le mieux-être. Nous vous répondrons en toute confidentialité.",
      phone: "+221 71 121 43 43",
      whatsapp: "+221 71 121 43 43",
      securityTitle: "100% Confidentiel",
      securityDesc: "Vos données ne sont jamais partagées. Elles servent uniquement à votre prise en charge."
    })
  }
});

const formData = ref({
  name: '',
  initials: '',
  phone: '',
  email: '',
  object: 'Problème social',
  otherObject: '',
  expert: store.selectedExpert,
  contactPref: 'WhatsApp',
  description: '',
  honey: '' // Honeypot field for bots
});

// Watch for changes in the global store to pre-fill the form
watch(() => store.selectedExpert, (newVal) => {
  formData.value.expert = newVal;
});

const loading = ref(false);
const successMessage = ref('');
const errorMessage = ref('');

const dynExperts = ref([]);

const fetchExperts = async () => {
  try {
    const response = await axios.get('/api/experts');
    dynExperts.value = response.data;
  } catch (err) {
    console.error("Failed to load experts for select:", err);
  }
}

onMounted(() => {
  fetchExperts();
});

const handleSubmit = async () => {
  if (formData.value.honey) {
    // Silent fail for bots
    successMessage.value = "Votre demande a été envoyée avec succès.";
    return;
  }
  loading.value = true;
  successMessage.value = '';
  errorMessage.value = '';
  
  try {
    const finalObject = formData.value.object === 'Autre' ? `Autre: ${formData.value.otherObject}` : formData.value.object;
    const expertText = formData.value.expert ? `[Expert: ${formData.value.expert}]` : '';
    const emailInfo = formData.value.contactPref === 'Email' ? ` (Email: ${formData.value.email})` : '';

    await axios.post('/api/contact', {
      name: formData.value.name || formData.value.initials || 'Anonyme',
      email: formData.value.phone + emailInfo, // Append email info for admin visibility
      message: `${expertText} [Objet: ${finalObject}] - Préf: ${formData.value.contactPref}\n\nDescription:\n${formData.value.description}`
    });
    
    successMessage.value = "Votre demande a été envoyée avec succès. Un conseiller vous contactera.";
    formData.value = {
      name: '',
      initials: '',
      phone: '',
      object: 'Stress, anxiété ou mal-être',
      contactPref: 'WhatsApp',
      description: ''
    };
  } catch (err) {
    console.error(err);
    errorMessage.value = "Une erreur est survenue lors de l'envoi. Veuillez réessayer.";
  } finally {
    loading.value = false;
  }
};

const icons = {
  phone: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  message: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  send: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12.004 22.003c-2.128 0-4.119-.573-5.834-1.577l-4.17 1.104 1.122-4.067a9.96 9.96 0 0 1-1.713-5.553c0-5.514 4.49-10.004 10.004-10.004 5.514 0 10.004 4.49 10.004 10.004 0 5.514-4.49 10.003-10.004 10.003zm0-18.334c-4.59 0-8.33 3.74-8.33 8.334 0 1.8.57 3.485 1.543 4.876l-.658 2.384 2.457-.65a8.293 8.293 0 0 0 4.988 1.63c4.59 0 8.33-3.74 8.33-8.334s-3.74-8.334-8.33-8.334z"/></svg>`
};
</script>

<template>
  <section id="contact" class="contact-section">
    <div class="container lg-container">
      <div class="contact-card reveal">
        <!-- Left Panel: Info & Confidence -->
        <div class="info-panel">
          <div class="panel-accent"></div>
          
          <div class="panel-content">
            <h3 class="panel-title">{{ props.data.panelTitle || 'Parlons-en.' }}</h3>
            <p class="panel-desc">
              {{ props.data.panelDesc || "Remplissez ce formulaire. C'est le premier pas vers le mieux-être. Nous vous répondrons en toute confidentialité." }}
            </p>
            
            <div class="contact-methods">
              <div class="method-item" v-if="props.data.phone">
                <div class="method-icon" v-html="icons.phone"></div>
                <div>
                  <p class="method-label">Appelez-nous</p>
                  <a :href="`tel:${props.data.phone.replace(/\s+/g, '')}`" class="method-link">{{ props.data.phone }}</a> 
                </div>
              </div>
              <div class="method-item" v-if="props.data.whatsapp">
                <div class="method-icon" v-html="icons.whatsapp"></div>
                <div>
                  <p class="method-label">WhatsApp</p>
                  <a :href="`https://wa.me/${props.data.whatsapp.replace(/\s+/g, '')}`" target="_blank" class="method-link">{{ props.data.whatsapp }}</a>
                </div>
              </div>
            </div>
          </div>

          <div class="security-badge">
            <div class="badge-header">
              <span class="lock-icon" v-html="icons.lock"></span>
              <span class="badge-text">{{ props.data.securityTitle || '100% Confidentiel' }}</span>
            </div>
            <p class="badge-desc">{{ props.data.securityDesc || 'Vos données ne sont jamais partagées. Elles servent uniquement à votre prise en charge.' }}</p>
          </div>
        </div>

        <!-- Right Panel: Form -->
        <div class="form-panel">
          <form @submit.prevent="handleSubmit" class="main-form">
            <!-- Honeypot to trap Bots -->
            <input type="text" v-model="formData.honey" style="display:none;" tabindex="-1" autocomplete="off" />

            <div class="form-grid">
              <div class="form-group">
                <label>Nom (Facultatif)</label>
                <input 
                  type="text" 
                  v-model="formData.name" 
                  placeholder="Anonyme"
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label>Initiales</label>
                <input 
                  type="text" 
                  v-model="formData.initials" 
                  placeholder="ex: A.B."
                  class="form-input"
                />
              </div>
            </div>

            <div class="form-grid">
              <div class="form-group">
                <label>Téléphone (WhatsApp)*</label>
                <input 
                  type="tel" 
                  v-model="formData.phone" 
                  placeholder="+221 ..."
                  required
                  class="form-input"
                />
              </div>
              <div class="form-group">
                <label>Contact préféré</label>
                <select v-model="formData.contactPref" class="form-select">
                  <option value="WhatsApp">WhatsApp</option>
                  <option value="Appel direct">Appel direct</option>
                  <option value="Email">Email</option>
                </select>
              </div>
              
              <!-- Conditional Email Input -->
              <div class="form-group" v-if="formData.contactPref === 'Email'">
                <label>Adresse Email*</label>
                <input 
                  type="email" 
                  v-model="formData.email" 
                  placeholder="votre@email.com"
                  required
                  class="form-input"
                />
              </div>
            </div>

            <div class="form-group">
              <label>Objet de la demande</label>
              <select v-model="formData.object" class="form-select">
                <option>Problème social</option>
                <option>Souci personnel ou familial</option>
                <option>Stress, anxiété ou mal-être</option>
                <option value="Autre">Autre</option>
              </select>
            </div>

            <!-- Condition for "Autre" -->
            <div class="form-group" v-if="formData.object === 'Autre'">
              <label>Précisez votre besoin*</label>
              <input 
                type="text" 
                v-model="formData.otherObject" 
                placeholder="Quel est votre besoin ?"
                required
                class="form-input"
              />
            </div>

            <div class="form-group">
              <label>Expert souhaité (Optionnel)</label>
              <select v-model="formData.expert" class="form-select">
                <option value="">-- Aucun expert en particulier --</option>
                <option v-for="expert in dynExperts" :key="expert.id" :value="expert.title">{{ expert.title }}</option>
              </select>
            </div>

            <div class="form-group">
              <label>Description</label>
              <textarea 
                v-model="formData.description" 
                rows="4" 
                placeholder="Expliquez brièvement votre situation..."
                class="form-textarea"
              ></textarea>
            </div>

            <div v-if="successMessage" class="alert alert-success">{{ successMessage }}</div>
            <div v-if="errorMessage" class="alert alert-error">{{ errorMessage }}</div>

            <button type="submit" class="submit-btn" :disabled="loading">
              {{ loading ? 'Envoi en cours...' : 'Envoyer ma demande' }}
              <span class="btn-icon" v-html="icons.send" v-if="!loading"></span>
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact-section {
  padding: var(--spacing-xl) 0;
  background-color: white;
  position: relative;
}

.lg-container {
  max-width: 1100px;
}

.contact-card {
  display: flex;
  background: white;
  border-radius: 2.5rem;
  overflow: hidden;
  box-shadow: 0 30px 60px rgba(0,0,0,0.08);
  border: 1px solid #f1f1f1;
}

/* Info Panel (Left) */
.info-panel {
  flex: 0 0 40%;
  background-color: var(--color-primary-dark);
  color: white;
  padding: 4rem 3rem;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.panel-accent {
  position: absolute;
  top: -100px;
  right: -100px;
  width: 250px;
  height: 250px;
  background: var(--color-primary);
  opacity: 0.15;
  filter: blur(60px);
  border-radius: 50%;
}

.panel-title {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
  position: relative;
}

.panel-desc {
  font-size: 1.1rem;
  color: rgba(255,255,255,0.8);
  line-height: 1.6;
  margin-bottom: 3rem;
  position: relative;
}

.contact-methods {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  position: relative;
}

.method-item {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.method-icon {
  width: 48px;
  height: 48px;
  background-color: rgba(255,255,255,0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-primary-light);
}

.method-label {
  font-size: 0.85rem;
  color: rgba(255,255,255,0.6);
  margin-bottom: 2px;
}

.method-value, .method-link {
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 1.1rem;
  color: white;
  text-decoration: none;
  transition: color var(--transition-fast);
}

.method-link:hover {
  color: var(--color-secondary);
  text-decoration: underline;
}

.security-badge {
  background-color: rgba(0,0,0,0.2);
  padding: 1.5rem;
  border-radius: 1.5rem;
  border: 1px solid rgba(255,255,255,0.1);
  margin-top: 3rem;
}

.badge-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.5rem;
}

.lock-icon {
  color: var(--color-secondary);
}

.badge-text {
  font-weight: 800;
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: var(--color-secondary);
}

.badge-desc {
  font-size: 0.8rem;
  color: rgba(255,255,255,0.7);
  line-height: 1.4;
}

/* Form Panel (Right) */
.form-panel {
  flex: 1;
  padding: 4rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--color-primary-dark);
  margin-bottom: 0.5rem;
}

.form-input, .form-select, .form-textarea {
  width: 100%;
  padding: 0.85rem 1.25rem;
  background-color: #f8f8f8;
  border: 1px solid #eee;
  border-radius: 1rem;
  font-size: 1rem;
  color: var(--color-text);
  transition: all 0.3s ease;
  outline: none;
}

.form-input:focus, .form-select:focus, .form-textarea:focus {
  background-color: white;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 4px rgba(42, 157, 143, 0.1);
}

.form-textarea {
  resize: none;
}

.submit-btn {
  width: 100%;
  background-color: var(--color-secondary);
  color: white;
  padding: 1.25rem;
  border-radius: 1rem;
  border: none;
  font-size: 1.1rem;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1rem;
  box-shadow: 0 10px 20px rgba(231, 111, 81, 0.2);
}

.submit-btn:hover:not(:disabled) {
  background-color: #f4a261; /* Darker secondary */
  transform: translateY(-3px);
  box-shadow: 0 15px 30px rgba(231, 111, 81, 0.3);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.alert {
  padding: 1rem;
  border-radius: 0.5rem;
  margin-bottom: 1.5rem;
  text-align: center;
  font-weight: 600;
}

.alert-success {
  background-color: #e6f4ea;
  color: #1e8e3e;
}

.alert-error {
  background-color: #fce8e6;
  color: #d93025;
}

/* Responsive */
@media (max-width: 1024px) {
  .lg-container { max-width: 90%; }
}

@media (max-width: 868px) {
  .contact-card { flex-direction: column; }
  .info-panel { padding: 3rem; }
  .form-panel { padding: 3rem; }
}

@media (max-width: 480px) {
  .info-panel, .form-panel { padding: 2rem; }
  .form-grid { grid-template-columns: 1fr; }
  .panel-title { font-size: 2rem; }
  .submit-btn { font-size: 1rem; }
}
</style>
