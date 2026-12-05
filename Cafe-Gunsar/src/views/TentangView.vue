<script setup>
import { menu } from '../store.js'
import InfoCafe from '../components/InfoCafe.vue'
</script>

<template>
  <h1>Tentang</h1>
  <p>Aplikasi latihan Pertemuan 11: katalog daftar menu dan pengelolaan Cafe-Gunsar.</p>

  <InfoCafe nama-cafe="Cafe-Gunsar" :tahun-berdiri="2026" :total-menu="menu.length" />
</template>