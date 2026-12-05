<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menu } from '../store.js'

const route = useRoute()
const item = computed(() => menu.value.find((m) => m.id === Number(route.params.id)))

const hargaFormatted = computed(() => {
  if (!item.value) return ''
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(item.value.harga)
})
</script>

<template>
  <section v-if="item" class="detail-menu">
    <div class="header-detail">
      <span class="kategori">{{ item.kategori }}</span>
      <span class="badge" :class="item.tersedia ? 'tersedia' : 'kosong'">
        {{ item.tersedia ? 'Tersedia' : 'Habis' }}
      </span>
    </div>

    <h1>{{ item.nama }}</h1>
    <p class="harga">{{ hargaFormatted }}</p>

    <div class="aksi-detail">
      <RouterLink :to="`/menu/${item.id}/edit`" class="btn-edit">Edit Menu</RouterLink>
    </div>
  </section>

  <p v-else class="tidak-ditemukan">Menu tidak ditemukan.</p>

  <RouterLink to="/" class="kembali">&larr; Kembali ke daftar menu</RouterLink>
</template>

<style scoped>
.detail-menu {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px 24px;
  margin-bottom: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.header-detail {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.kategori {
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #6b7280;
}

.badge {
  padding: 3px 10px;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
}

.badge.tersedia {
  color: #065f46;
  background-color: #d1fae5;
}

.badge.kosong {
  color: #991b1b;
  background-color: #fee2e2;
}

.detail-menu h1 {
  margin: 0 0 8px;
  font-size: 1.5rem;
  color: #111827;
}

.harga {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
  color: #0891b2;
}

.aksi-detail {
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px solid #f3f4f6;
}

.btn-edit {
  display: inline-block;
  padding: 8px 16px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #ffffff;
  background-color: #0891b2;
  text-decoration: none;
  border-radius: 6px;
  transition: background-color 0.15s;
}

.btn-edit:hover {
  background-color: #0e7490;
}

.tidak-ditemukan {
  color: #6b7280;
  margin-bottom: 16px;
}

.kembali {
  display: inline-block;
  color: #0891b2;
  text-decoration: none;
  font-weight: 500;
}

.kembali:hover {
  text-decoration: underline;
}
</style>