<script setup>
import { ref, computed } from 'vue'
import { menu, hapusCard } from '../store.js'
import MenuCard from '../components/MenuCard.vue'

const filterKategori = ref(null)
const urutHarga = ref(false)
const cariNama = ref('')

const tampil = computed(() => {
  let hasil =
    filterKategori.value === null
      ? menu.value
      : menu.value.filter((m) => m.kategori === filterKategori.value)

  const kataKunci = cariNama.value.toLowerCase()
  if (kataKunci) {
    hasil = hasil.filter((m) => m.nama.toLowerCase().includes(kataKunci))
  }

  if (urutHarga.value) {
    return [...hasil].sort((a, b) => b.harga - a.harga)
  }

  return hasil
})
</script>

<template>
  <h1>Daftar Menu</h1>

  <div class="filter">
    <input
      v-model.trim="cariNama"
      type="text"
      placeholder="Cari nama menu..."
      class="input-cari"
    />
    <div class="grup-tombol">
      <button @click="filterKategori = null" :class="{ aktif: filterKategori === null }">Semua</button>
      <button @click="filterKategori = 'Makanan'" :class="{ aktif: filterKategori === 'Makanan' }">Makanan</button>
      <button @click="filterKategori = 'Minuman'" :class="{ aktif: filterKategori === 'Minuman' }">Minuman</button>
      <button @click="filterKategori = 'Camilan'" :class="{ aktif: filterKategori === 'Camilan' }">Camilan</button>
      <span class="pemisah"></span>
      <button @click="urutHarga = !urutHarga" :class="{ aktif: urutHarga }">
        {{ urutHarga ? 'Harga: Tertinggi ↓' : 'Urutkan Harga' }}
      </button>
    </div>
  </div>

  <p v-if="tampil.length === 0" class="kosong">Tidak ada menu untuk filter ini.</p>

  <div v-else class="daftar">
    <MenuCard v-for="m in tampil" :key="m.id" v-bind="m" @del="hapusCard" />
  </div>
</template>

<style scoped>
.filter {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 12px 16px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.input-cari {
  flex: 1 1 220px;
  padding: 8px 14px;
  font-size: 0.9rem;
  color: #1f2937;
  background: #f9fafb;
  border: 1px solid #d1d5db;
  border-radius: 9999px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease;
}

.input-cari:focus {
  background: #ffffff;
  border-color: #0891b2;
  box-shadow: 0 0 0 3px rgba(8, 145, 178, 0.15);
}

.grup-tombol {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.pemisah {
  width: 1px;
  height: 20px;
  background: #e5e7eb;
  margin: 0 2px;
}

.filter button {
  padding: 7px 14px;
  font-size: 0.85rem;
  font-weight: 500;
  color: #374151;
  background: #f3f4f6;
  border: 1px solid transparent;
  border-radius: 9999px;
  cursor: pointer;
  transition: all 0.15s ease;
}

.filter button:hover {
  background: #e5e7eb;
  color: #111827;
}

.filter button.aktif {
  background: #0891b2;
  color: #ffffff;
  font-weight: 600;
  box-shadow: 0 2px 6px rgba(8, 145, 178, 0.25);
}

.filter button.aktif:hover {
  background: #0e7490;
}

.daftar {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}

.kosong {
  color: #6b7280;
}
</style>