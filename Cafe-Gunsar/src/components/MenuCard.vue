<script setup>
import { computed } from 'vue'

const props = defineProps({
  id: Number,
  nama: String,
  kategori: String,
  harga: Number,
  tersedia: Boolean,
})

const emit = defineEmits(['del'])

const hargaFormatted = computed(() => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(props.harga)
})

function konfirmasiHapus() {
  if (confirm(`Hapus menu "${props.nama}"?`)) {
    emit('del', props.id)
  }
}
</script>

<template>
  <article class="kartu" :class="{ habis: !tersedia }">
    <div class="header-kartu">
      <span class="kategori">{{ kategori }}</span>
      <span class="badge" :class="tersedia ? 'tersedia' : 'kosong'">
        {{ tersedia ? 'Tersedia' : 'Habis' }}
      </span>
    </div>

    <h3 class="nama">{{ nama }}</h3>
    <p class="harga">{{ hargaFormatted }}</p>

    <div class="aksi">
      <RouterLink :to="`/menu/${id}`" class="btn-detail">Detail</RouterLink>
      <button @click="konfirmasiHapus" class="btn-hapus">Hapus</button>
    </div>
  </article>
</template>

<style scoped>
.kartu {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.kartu:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.1);
}

.kartu.habis {
  opacity: 0.75;
  background: #f9fafb;
}

.header-kartu {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.kategori {
  font-size: 0.75rem;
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

.nama {
  margin: 0 0 6px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #111827;
}

.harga {
  margin: 0 0 16px;
  font-size: 1rem;
  font-weight: 600;
  color: #0891b2;
}

.aksi {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding-top: 12px;
  border-top: 1px solid #f3f4f6;
}

.btn-detail {
  text-decoration: none;
  font-size: 0.875rem;
  font-weight: 600;
  color: #0891b2;
  padding: 6px 12px;
  border-radius: 6px;
  background-color: #ecfeff;
  transition: background-color 0.15s;
}

.btn-detail:hover {
  background-color: #cffafe;
}

.btn-hapus {
  font-size: 0.875rem;
  font-weight: 600;
  color: #dc2626;
  background-color: #fef2f2;
  border: 1px solid #fecaca;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.15s;
}

.btn-hapus:hover {
  background-color: #fee2e2;
}
</style>