<script setup>
defineProps({
  namaCafe: String,
  tahunBerdiri: Number,
  totalMenu: Number,
})
</script>

<template>
  <section class="info-cafe">
    <h3>Profil {{ namaCafe }}</h3>
    <ul>
      <li><strong>Tahun Berdiri:</strong> {{ tahunBerdiri }}</li>
      <li><strong>Total Menu Tersedia:</strong> {{ totalMenu }} item</li>
    </ul>
  </section>
</template>

<style scoped>
.info-cafe {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px 20px;
  margin-top: 16px;
  max-width: 420px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.info-cafe h3 {
  margin: 0 0 8px;
  color: #111827;
}

.info-cafe ul {
  margin: 0;
  padding-left: 20px;
  color: #4b5563;
  display: grid;
  gap: 4px;
}
</style>