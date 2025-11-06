import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Create and mount the app
const app = createApp(App)

// Use router
app.use(router)

// Mount to DOM
app.mount('#app')