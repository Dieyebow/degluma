<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMsg = ref('')

const handleLogin = async () => {
  loading.value = true
  errorMsg.value = ''
  
  try {
    const response = await axios.post('/api/auth/login', {
      email: email.value,
      password: password.value
    })
    
    if (response.data.token) {
      localStorage.setItem('adminToken', response.data.token)
      axios.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`
      router.push('/admin')
    }
  } catch (err) {
    if (err.response && err.response.status === 401) {
      errorMsg.value = 'Identifiants incorrects.'
    } else {
      errorMsg.value = 'Erreur du serveur. Veuillez réessayer plus tard.'
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-wrapper">
    <div class="login-card">
      <div class="login-header">
        <img src="/degluma-logo-final.png" alt="Degluma" class="logo" />
        <h2>Espace Administration</h2>
        <p>Connectez-vous pour gérer le contenu de votre site web.</p>
      </div>
      
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label>Email</label>
          <input 
            type="email" 
            v-model="email" 
            required 
            placeholder="admin@degluma.com"
            class="form-input"
          />
        </div>
        
        <div class="form-group">
          <label>Mot de passe</label>
          <input 
            type="password" 
            v-model="password" 
            required
            class="form-input"
          />
        </div>
        
        <div v-if="errorMsg" class="error-banner">
          {{ errorMsg }}
        </div>
        
        <button type="submit" class="submit-btn" :disabled="loading">
          {{ loading ? 'Connexion...' : 'Se connecter' }}
        </button>
      </form>
      
      <div class="login-footer">
        <a href="/">← Retour au site public</a>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8fafc;
  padding: 1rem;
}

.login-card {
  background: white;
  width: 100%;
  max-width: 420px;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  padding: 2.5rem;
}

.login-header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  height: 48px;
  margin-bottom: 1.5rem;
}

.login-header h2 {
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  font-size: 1.5rem;
  margin-bottom: 0.5rem;
}

.login-header p {
  color: #64748b;
  font-size: 0.9rem;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #334155;
  margin-bottom: 0.5rem;
}

.form-input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  font-size: 1rem;
  transition: all 0.2s;
  outline: none;
}

.form-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(42, 157, 143, 0.15);
}

.error-banner {
  background-color: #fef2f2;
  color: #ef4444;
  padding: 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.9rem;
  margin-bottom: 1.25rem;
  text-align: center;
}

.submit-btn {
  width: 100%;
  padding: 0.85rem;
  background-color: var(--color-primary);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.submit-btn:hover:not(:disabled) {
  background-color: var(--color-primary-dark);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.login-footer {
  margin-top: 2rem;
  text-align: center;
}

.login-footer a {
  color: #64748b;
  text-decoration: none;
  font-size: 0.9rem;
  transition: color 0.2s;
}

.login-footer a:hover {
  color: var(--color-primary);
}
</style>
