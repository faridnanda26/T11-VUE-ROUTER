<script setup>
import { menu, tambahMenu } from '../store.js'
import FormMenu from '../components/FormMenu.vue'

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(angka)
}
</script>

<template>
  <h1>Kelola Menu</h1>

  <ul class="daftar-ringkas">
    <li v-for="m in menu" :key="m.id">
      <strong>{{ m.nama }}</strong> — {{ m.kategori }} ({{ formatRupiah(m.harga) }})
      <span class="status" :class="m.tersedia ? 'tersedia' : 'habis'">
        [{{ m.tersedia ? 'Tersedia' : 'Habis' }}]
      </span>
    </li>
  </ul>

  <FormMenu @simpan="tambahMenu" />
</template>

<style scoped>
.daftar-ringkas {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 16px 16px 16px 32px;
  display: grid;
  gap: 6px;
  max-width: 540px;
}

.status {
  font-size: 0.85rem;
  font-weight: 600;
  margin-left: 4px;
}

.status.tersedia {
  color: #065f46;
}

.status.habis {
  color: #991b1b;
}
</style>