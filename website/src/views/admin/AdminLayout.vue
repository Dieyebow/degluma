<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleLogout = () => {
  localStorage.removeItem('adminToken')
  router.push('/admin/login')
}
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <img src="/degluma-logo-final.png" alt="Degluma Admin" class="admin-logo" />
        <span class="badge">Back-office</span>
      </div>
      
      <nav class="sidebar-nav">
        <router-link to="/admin" class="nav-item" exact-active-class="active">
          Dashboard
        </router-link>
        <router-link to="/admin/sections" class="nav-item" active-class="active">
          Pages & Contenu
        </router-link>
        <router-link to="/admin/experts" class="nav-item" active-class="active">
          Réseau d'experts
        </router-link>
        <router-link to="/admin/messages" class="nav-item" active-class="active">
          Demandes de contact
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <button @click="handleLogout" class="logout-btn">
          Déconnexion
        </button>
      </div>
    </aside>

    <main class="admin-main">
      <header class="admin-header">
        <h1>Administration</h1>
        <a href="/" target="_blank" class="view-site-btn">Voir le site →</a>
      </header>
      
      <div class="admin-content">
        <router-view></router-view>
      </div>
    </main>
  </div>
</template>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
  background-color: #f8fafc;
  font-family: var(--font-body);
}

.admin-sidebar {
  width: 280px;
  background-color: white;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
}

.sidebar-header {
  padding: 2rem;
  border-bottom: 1px solid #e2e8f0;
}

.admin-logo {
  width: 150px;
  display: block;
  margin-bottom: 0.5rem;
}

.badge {
  background-color: var(--color-primary-light);
  color: white;
  font-size: 0.7rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  text-transform: uppercase;
  font-weight: bold;
}

.sidebar-nav {
  padding: 1.5rem 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  flex-grow: 1;
}

.nav-item {
  padding: 0.85rem 1rem;
  border-radius: 8px;
  color: #475569;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s;
}

.nav-item:hover {
  background-color: #f1f5f9;
  color: var(--color-primary-dark);
}

.nav-item.active {
  background-color: var(--color-primary);
  color: white;
}

.sidebar-footer {
  padding: 1.5rem;
  border-top: 1px solid #e2e8f0;
}

.logout-btn {
  width: 100%;
  padding: 0.75rem;
  background-color: #fee2e2;
  color: #ef4444;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.logout-btn:hover {
  background-color: #fecaca;
}

.admin-main {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.admin-header {
  height: 80px;
  background-color: white;
  border-bottom: 1px solid #e2e8f0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
}

.admin-header h1 {
  font-size: 1.25rem;
  font-family: var(--font-heading);
  color: var(--color-primary-dark);
  margin: 0;
}

.view-site-btn {
  font-size: 0.9rem;
  color: var(--color-primary);
  text-decoration: none;
  font-weight: 600;
  padding: 0.5rem 1rem;
  border: 1px solid var(--color-primary-light);
  border-radius: 20px;
  transition: all 0.2s;
}

.view-site-btn:hover {
  background-color: var(--color-primary-light);
  color: white;
}

.admin-content {
  padding: 2.5rem;
  flex-grow: 1;
  overflow-y: auto;
}
</style>
