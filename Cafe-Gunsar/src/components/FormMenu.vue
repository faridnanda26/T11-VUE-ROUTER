<script setup>
import { reactive, ref, watchEffect } from 'vue'

const props = defineProps({
  dataAwal: {
    type: Object,
    default: null,
  },
  judulForm: {
    type: String,
    default: 'Tambah Menu Baru',
  },
  teksTombol: {
    type: String,
    default: 'Simpan Menu',
  },
})

const emit = defineEmits(['simpan'])

const form = reactive({
  nama: '',
  kategori: 'Makanan',
  harga: 15000,
  tersedia: true,
})

const error = ref({})

watchEffect(() => {
  if (props.dataAwal) {
    form.nama = props.dataAwal.nama
    form.kategori = props.dataAwal.kategori
    form.harga = props.dataAwal.harga
    form.tersedia = props.dataAwal.tersedia
  }
})

function validasi() {
  const e = {}
  if (form.nama.length < 3) {
    e.nama = 'Nama menu minimal 3 karakter'
  }
  if (!['Makanan', 'Minuman', 'Camilan'].includes(form.kategori)) {
    e.kategori = 'Pilih kategori yang valid'
  }
  if (typeof form.harga !== 'number' || Number.isNaN(form.harga) || form.harga < 1000) {
    e.harga = 'Harga minimal Rp 1.000'
  }
  return e
}

function kirim() {
  error.value = validasi()
  if (Object.keys(error.value).length > 0) return

  emit('simpan', { ...form })

  if (!props.dataAwal) {
    form.nama = ''
    form.kategori = 'Makanan'
    form.harga = 15000
    form.tersedia = true
  }
}
</script>

<template>
  <form class="form" @submit.prevent="kirim" novalidate>
    <h3>{{ judulForm }}</h3>

    <label>
      Nama Menu
      <input v-model.trim="form.nama" type="text" placeholder="Contoh: Es Teh Manis" />
      <small v-if="error.nama" class="salah">{{ error.nama }}</small>
    </label>

    <label>
      Kategori
      <select v-model="form.kategori">
        <option value="Makanan">Makanan</option>
        <option value="Minuman">Minuman</option>
        <option value="Camilan">Camilan</option>
      </select>
      <small v-if="error.kategori" class="salah">{{ error.kategori }}</small>
    </label>

    <label>
      Harga (Rp)
      <input v-model.number="form.harga" type="number" step="500" />
      <small v-if="error.harga" class="salah">{{ error.harga }}</small>
    </label>

    <label class="checkbox-label">
      <input v-model="form.tersedia" type="checkbox" />
      Menu tersedia (ready stock)
    </label>

    <div class="grup-aksi">
      <button type="submit" class="btn-simpan">{{ teksTombol }}</button>
      <slot name="aksi-tambahan" />
    </div>
  </form>
</template>

<style scoped>
.form {
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 20px 24px;
  margin-top: 16px;
  display: grid;
  gap: 14px;
  max-width: 440px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06);
}

.form h3 {
  margin: 0;
  color: #111827;
}

label {
  display: grid;
  gap: 4px;
  font-size: 0.9rem;
  font-weight: 500;
  color: #374151;
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

input[type='text'],
input[type='number'],
select {
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 0.95rem;
}

.salah {
  color: #b91c1c;
  font-size: 0.8rem;
  font-weight: 400;
}

.grup-aksi {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.btn-simpan {
  padding: 10px 16px;
  background: #0891b2;
  color: #ffffff;
  font-weight: 600;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.btn-simpan:hover {
  background: #0e7490;
}
</style>