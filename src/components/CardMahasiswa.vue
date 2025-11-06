<template>
  <div class="card">
    <div class="card-header">
      <h3>{{ nama }}</h3>
      <div class="actions">
        <button @click="$emit('edit', index)" class="btn-edit">✏️</button>
        <button @click="$emit('hapus', index)" class="btn-delete">🗑️</button>
      </div>
    </div>
    <p><strong>NIM:</strong> {{ nim }}</p>
    <p><strong>Prodi:</strong> {{ prodi }}</p>
  </div>
</template>

<script setup>
defineProps({
  nama: String,
  nim: String,
  prodi: String,
  index: Number
})

defineEmits(['hapus', 'edit'])
</script>

<style scoped>
.card {
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  padding: 15px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  margin-bottom: 10px;
}

.card-header h3 {
  margin: 0;
  color: #1e3c72;
}

.actions {
  display: flex;
  gap: 5px;
}

.btn-edit, .btn-delete {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  border-radius: 3px;
}

.btn-edit:hover {
  background: rgba(52, 152, 219, 0.1);
}

.btn-delete:hover {
  background: rgba(231, 76, 60, 0.1);
}
</style>