<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { menu, updateMenu } from '../store.js'
import FormMenu from '../components/FormMenu.vue'

const route = useRoute()
const router = useRouter()

const idMenu = computed(() => Number(route.params.id))
const item = computed(() => menu.value.find((m) => m.id === idMenu.value))

function simpanPerubahan(dataBaru) {
  updateMenu(idMenu.value, dataBaru)
  router.push(`/menu/${idMenu.value}`)
}
</script>

<template>
  <section v-if="item">
    <h1>Edit Menu</h1>

    <FormMenu
      :data-awal="item"
      judul-form="Ubah Informasi Menu"
      teks-tombol="Simpan Perubahan"
      @simpan="simpanPerubahan"
    >
      <template #aksi-tambahan>
        <RouterLink :to="`/menu/${item.id}`" class="btn-batal">Batal</RouterLink>
      </template>
    </FormMenu>
  </section>

  <div v-else>
    <p class="tidak-ditemukan">Menu tidak ditemukan.</p>
    <RouterLink to="/" class="kembali">&larr; Kembali ke daftar menu</RouterLink>
  </div>
</template>

<style scoped>
.btn-batal {
  padding: 9px 14px;
  color: #4b5563;
  background: #f3f4f6;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  border-radius: 6px;
}

.btn-batal:hover {
  background: #e5e7eb;
}

.tidak-ditemukan {
  color: #6b7280;
  margin-bottom: 16px;
}

.kembali {
  color: #0891b2;
  text-decoration: none;
  font-weight: 500;
}
</style>