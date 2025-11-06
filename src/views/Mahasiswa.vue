<template>
  <div class="container">
    <!-- Header -->
    <div class="header">
      <h1>{{ title }}</h1>
      <div class="stats">
        <span>Total: {{ mahasiswa.length }} mahasiswa</span>
      </div>
    </div>

    <!-- Form Input -->
    <div class="form-section">
      <h2>Tambah Mahasiswa</h2>
      <div class="form">
        <input v-model="nama" placeholder="Nama" class="input" />
        <input v-model="nim" placeholder="NIM" class="input" />
        <input v-model="prodi" placeholder="Prodi" class="input" />
        <button @click="tambahMahasiswa" class="btn-primary" :disabled="!isFormValid">
          Tambah
        </button>
      </div>
    </div>

    <!-- Data List -->
    <div class="data-section">
      <div class="section-header">
        <h2>Daftar Mahasiswa</h2>
        <div class="actions">
          <button @click="exportData" class="btn-secondary" :disabled="!mahasiswa.length">
            Export
          </button>
          <button @click="clearAllData" class="btn-danger" :disabled="!mahasiswa.length">
            Hapus Semua
          </button>
        </div>
      </div>

      <!-- Cards -->
      <div v-if="mahasiswa.length" class="cards">
        <CardMahasiswa
          v-for="(mhs, index) in mahasiswa"
          :key="mhs.id"
          :nama="mhs.nama"
          :nim="mhs.nim"
          :prodi="mhs.prodi"
          :index="index"
          @hapus="hapusMahasiswa"
          @edit="editMahasiswa"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="empty">
        <p>Belum ada data mahasiswa</p>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="showEditModal" class="modal">
      <div class="modal-content">
        <h3>Edit Data</h3>
        <input v-model="editData.nama" class="input" />
        <input v-model="editData.nim" class="input" />
        <input v-model="editData.prodi" class="input" />
        <div class="modal-actions">
          <button @click="closeEditModal" class="btn-secondary">Batal</button>
          <button @click="saveEdit" class="btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CardMahasiswa from '@/components/CardMahasiswa.vue'

// Data
const title = ref('Manajemen Mahasiswa')
const nama = ref('')
const nim = ref('')
const prodi = ref('')
const mahasiswa = ref([])
const showEditModal = ref(false)
const editData = ref({})
const editIndex = ref(-1)

// Computed
const isFormValid = computed(() => nama.value.trim() && nim.value.trim() && prodi.value.trim())

// Lifecycle
onMounted(() => {
  const saved = localStorage.getItem('mahasiswaData')
  if (saved) mahasiswa.value = JSON.parse(saved)
})

// Methods
function tambahMahasiswa() {
  if (!isFormValid.value) return
  
  const newData = {
    id: Date.now(),
    nama: nama.value.trim(),
    nim: nim.value.trim(),
    prodi: prodi.value.trim()
  }
  
  mahasiswa.value.unshift(newData)
  saveToLocalStorage()
  resetForm()
  alert('Data berhasil ditambahkan!')
}

function hapusMahasiswa(index) {
  if (confirm('Hapus data ini?')) {
    mahasiswa.value.splice(index, 1)
    saveToLocalStorage()
  }
}

function editMahasiswa(index) {
  editIndex.value = index
  editData.value = { ...mahasiswa.value[index] }
  showEditModal.value = true
}

function saveEdit() {
  mahasiswa.value[editIndex.value] = { ...editData.value }
  saveToLocalStorage()
  closeEditModal()
  alert('Data berhasil diupdate!')
}

function closeEditModal() {
  showEditModal.value = false
  editData.value = {}
}

function resetForm() {
  nama.value = nim.value = prodi.value = ''
}

function exportData() {
  const dataStr = JSON.stringify(mahasiswa.value, null, 2)
  const blob = new Blob([dataStr], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `data-mahasiswa-${new Date().toISOString().split('T')[0]}.json`
  link.click()
}

function clearAllData() {
  if (confirm('Hapus semua data?')) {
    mahasiswa.value = []
    localStorage.removeItem('mahasiswaData')
  }
}

function saveToLocalStorage() {
  localStorage.setItem('mahasiswaData', JSON.stringify(mahasiswa.value))
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.header h1 {
  color: #1e3c72;
  margin: 0;
}

.stats {
  background: #1e3c72;
  color: white;
  padding: 10px 20px;
  border-radius: 8px;
}

.form-section {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

.form-section h2 {
  margin-top: 0;
  color: #1e3c72;
}

.form {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr auto;
  gap: 10px;
  align-items: end;
}

.input {
  padding: 10px;
  border: 2px solid #ddd;
  border-radius: 5px;
  font-size: 16px;
}

.input:focus {
  outline: none;
  border-color: #1e3c72;
}

.btn-primary {
  background: #27ae60;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-primary:hover:not(:disabled) {
  background: #229954;
}

.btn-primary:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.data-section {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.actions {
  display: flex;
  gap: 10px;
}

.btn-secondary {
  background: #3498db;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-secondary:hover:not(:disabled) {
  background: #2980b9;
}

.btn-danger {
  background: #e74c3c;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
}

.btn-danger:hover:not(:disabled) {
  background: #c0392b;
}

.btn-secondary:disabled,
.btn-danger:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 15px;
}

.empty {
  text-align: center;
  padding: 40px;
  color: #666;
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
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 90%;
  max-width: 400px;
}

.modal-content h3 {
  margin-top: 0;
  color: #1e3c72;
}

.modal-content .input {
  width: 100%;
  margin-bottom: 15px;
}

.modal-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
}

/* Responsive */
@media (max-width: 768px) {
  .form {
    grid-template-columns: 1fr;
  }
  
  .header {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
  
  .section-header {
    flex-direction: column;
    gap: 15px;
  }
  
  .cards {
    grid-template-columns: 1fr;
  }
  
  .modal-actions {
    flex-direction: column;
  }
}
</style>