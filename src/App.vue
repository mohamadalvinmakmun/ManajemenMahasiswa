<template>
  <div id="app">
    <!-- Header Section -->
    <header class="app-header">
      <div class="header-content">
        <div class="logo-section">
          <img 
            src="/logo.png" 
            alt="Logo Politeknik Gajah Tunggal" 
            class="logo"
          />
          <div class="title-section">
            <h1 class="institution-name">Politeknik Gajah Tunggal</h1>
            <p class="app-subtitle">Sistem Manajemen Data Mahasiswa</p>
          </div>
        </div>
        
        <!-- Navigation -->
        <nav class="navigation">
          <router-link 
            to="/" 
            class="nav-link"
            :class="{ active: $route.name === 'Home' }"
          >
            <span class="nav-icon">🏠</span>
            Manajemen Mahasiswa
          </router-link>
          <router-link 
            to="/posts" 
            class="nav-link"
            :class="{ active: $route.name === 'Posts' }"
          >
            <span class="nav-icon">📊</span>
            Data dari API
          </router-link>
        </nav>
      </div>
    </header>

    <!-- Main Content -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Footer -->
    <footer class="app-footer">
      <div class="footer-content">
        <p>&copy; 2025 Politeknik Gajah Tunggal</p>
        
      </div>
    </footer>
  </div>
</template>

<script setup>
// Composition API setup
</script>

<style>
/* 🌐 Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary-color: #1e3c72;
  --secondary-color: #2a5298;
  --accent-color: #3498db;
  --dark-color: #2c3e50;
  --text-color: #333;
  --text-light: #7f8c8d;
  --border-radius: 8px;
  --box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1);
  --transition: all 0.3s ease;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  color: var(--text-color);
  line-height: 1.6;
  min-height: 100vh;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* 🧭 Header Styles */
.app-header {
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--secondary-color) 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: var(--box-shadow);
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

/* 🟡 Logo Bulat */
.logo-section {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logo {
  height: 60px;
  width: 60px;
  border-radius: 50%; /* Membuat bulat */
  object-fit: cover; /* Menjaga proporsi gambar */
  background: white;
  padding: 3px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
} 

.title-section h1 {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.app-subtitle {
  font-size: 0.9rem;
  opacity: 0.9;
}

/* 🔹 Navigation */
.navigation {
  display: flex;
  gap: 0.5rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  padding: 0.75rem 1.5rem;
  border-radius: var(--border-radius);
  transition: var(--transition);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 500;
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateY(-2px);
}

.nav-link.active {
  background: rgba(255, 255, 255, 0.2);
  font-weight: 600;
}

.nav-icon {
  font-size: 1.1rem;
}

/* 📄 Main Content */
.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

/* ⚙️ Footer */
.app-footer {
  background: var(--dark-color);
  color: white;
  text-align: center;
  padding: 1.5rem;
  margin-top: auto;
  border-top-left-radius: 16px;
  border-top-right-radius: 16px;
}

.footer-content p {
  margin: 0.25rem 0;
  opacity: 0.8;
}

/* ✨ Animasi Halus */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.fade-enter-from {
  opacity: 0;
  transform: translateY(10px);
}

.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

/* 📱 Responsif Mobile */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .logo-section {
    flex-direction: column;
    align-items: center;
  }

  .navigation {
    flex-direction: column;
    gap: 0.75rem;
    margin-top: 0.5rem;
  }

  .nav-link {
    width: 80%;
    justify-content: center;
  }

  .main-content {
    padding: 1rem;
  }
}

@media (max-width: 480px) {
  .title-section h1 {
    font-size: 1.25rem;
  }

  .app-subtitle {
    font-size: 0.8rem;
  }

  .logo {
    height: 50px;
    width: 50px;
  }
}
</style>
