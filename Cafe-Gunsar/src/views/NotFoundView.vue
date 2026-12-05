<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="not-found">
    <p class="kode">404</p>
    <h1>Halaman Tidak Ditemukan</h1>
    <p class="pesan">
      Maaf, halaman <code>{{ route.fullPath }}</code> tidak tersedia di Cafe-Gunsar.
    </p>
    <RouterLink to="/" class="btn-kembali">&larr; Kembali ke Daftar Menu</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  text-align: center;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 48px 24px;
  margin-top: 24px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.kode {
  margin: 0;
  font-size: 3.5rem;
  font-weight: 800;
  color: #0891b2;
  line-height: 1;
}

.not-found h1 {
  margin: 12px 0 8px;
  font-size: 1.5rem;
  color: #111827;
}

.pesan {
  margin: 0 0 24px;
  color: #6b7280;
}

.pesan code {
  background: #f3f4f6;
  padding: 2px 6px;
  border-radius: 4px;
  color: #dc2626;
}

.btn-kembali {
  display: inline-block;
  padding: 10px 18px;
  background: #0891b2;
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  border-radius: 8px;
  transition: background-color 0.15s;
}

.btn-kembali:hover {
  background: #0e7490;
}
</style>