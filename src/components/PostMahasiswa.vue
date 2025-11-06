<template>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>Data dari API</h1>
      <p>Contoh data dari JSONPlaceholder API</p>
    </div>

    <!-- Controls -->
    <div class="controls">
      <button @click="loadPosts" class="btn-primary" :disabled="loading">
        {{ loading ? 'Loading...' : 'Muat Data' }}
      </button>
      <select v-model="postsLimit" class="select">
        <option value="5">5 Posts</option>
        <option value="10">10 Posts</option>
        <option value="20">20 Posts</option>
      </select>
      <span v-if="posts.length" class="count">
        {{ displayedPosts.length }} posts
      </span>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="loading">
      <p>Memuat data...</p>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="error">
      <p>Error: {{ error }}</p>
      <button @click="loadPosts" class="btn-secondary">Coba Lagi</button>
    </div>

    <!-- Posts -->
    <div v-else-if="displayedPosts.length" class="posts">
      <div 
        v-for="post in displayedPosts" 
        :key="post.id" 
        class="post-card"
      >
        <h3>{{ post.title }}</h3>
        <p>{{ truncateText(post.body, 100) }}</p>
        <div class="post-footer">
          <span>User: {{ post.userId }}</span>
          <span>ID: {{ post.id }}</span>
          <button @click="viewPostDetails(post)" class="btn-small">
            Detail
          </button>
        </div>
      </div>
    </div>

    <!-- Empty -->
    <div v-else class="empty">
      <p>Klik "Muat Data" untuk menampilkan posts</p>
    </div>

    <!-- Modal -->
    <div v-if="selectedPost" class="modal" @click="closePostDetails">
      <div class="modal-content" @click.stop>
        <div class="modal-header">
          <h3>Detail Post</h3>
          <button @click="closePostDetails" class="close-btn">×</button>
        </div>
        <div class="modal-body">
          <h4>{{ selectedPost.title }}</h4>
          <p>{{ selectedPost.body }}</p>
          <div class="modal-stats">
            <div>
              <strong>User ID:</strong> {{ selectedPost.userId }}
            </div>
            <div>
              <strong>Post ID:</strong> {{ selectedPost.id }}
            </div>
            <div>
              <strong>Kata:</strong> {{ countWords(selectedPost.body) }}
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button @click="closePostDetails" class="btn-primary">Tutup</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'

// Data
const posts = ref([])
const loading = ref(false)
const error = ref('')
const postsLimit = ref('10')
const selectedPost = ref(null)

// Computed
const displayedPosts = computed(() => {
  return posts.value.slice(0, parseInt(postsLimit.value))
})

// Methods
async function loadPosts() {
  loading.value = true
  error.value = ''
  try {
    const response = await axios.get('https://jsonplaceholder.typicode.com/posts')
    posts.value = response.data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

function viewPostDetails(post) {
  selectedPost.value = post
}

function closePostDetails() {
  selectedPost.value = null
}

function truncateText(text, length) {
  return text.length > length ? text.substring(0, length) + '...' : text
}

function countWords(text) {
  return text.split(/\s+/).filter(word => word.length > 0).length
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.header h1 {
  color: #1e3c72;
  margin-bottom: 10px;
}

.header p {
  color: #666;
}

.controls {
  display: flex;
  gap: 15px;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.btn-primary {
  background: #1e3c72;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-primary:hover:not(:disabled) {
  background: #2a5298;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.select {
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

.count {
  background: #f8f9fa;
  padding: 5px 10px;
  border-radius: 15px;
  font-size: 14px;
}

.loading, .error, .empty {
  text-align: center;
  padding: 40px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.error {
  color: #e74c3c;
}

.btn-secondary {
  background: #95a5a6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 10px;
}

.posts {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
}

.post-card {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.post-card h3 {
  margin: 0 0 10px 0;
  color: #1e3c72;
  font-size: 16px;
}

.post-card p {
  margin: 0 0 15px 0;
  color: #666;
  line-height: 1.4;
}

.post-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #888;
}

.btn-small {
  background: #3498db;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 3px;
  cursor: pointer;
  font-size: 12px;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}

.modal-content {
  background: white;
  border-radius: 8px;
  width: 100%;
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #eee;
}

.modal-header h3 {
  margin: 0;
  color: #1e3c72;
}

.close-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #999;
}

.modal-body {
  padding: 20px;
}

.modal-body h4 {
  margin: 0 0 15px 0;
  color: #1e3c72;
}

.modal-body p {
  line-height: 1.6;
  margin-bottom: 20px;
}

.modal-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 10px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 5px;
}

.modal-stats div {
  text-align: center;
}

.modal-footer {
  padding: 20px;
  border-top: 1px solid #eee;
  text-align: right;
}

/* Responsive */
@media (max-width: 768px) {
  .controls {
    flex-direction: column;
    align-items: stretch;
  }
  
  .posts {
    grid-template-columns: 1fr;
  }
  
  .post-footer {
    flex-direction: column;
    gap: 10px;
    align-items: start;
  }
  
  .modal-stats {
    grid-template-columns: 1fr;
  }
}
</style>