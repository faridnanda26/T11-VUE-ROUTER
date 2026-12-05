<template>
  <header class="navbar">
    <RouterLink to="/" class="brand">Cafe-Gunsar</RouterLink>

    <nav class="menu">
      <RouterLink to="/">Menu</RouterLink>
      <RouterLink to="/tambah">Tambah Menu</RouterLink>
      <RouterLink to="/tentang">Tentang</RouterLink>
    </nav>
  </header>

  <main>
    <RouterView />
  </main>
</template>

<style>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 12px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.brand {
  font-size: 1.25rem;
  font-weight: 700;
  color: #111827;
  text-decoration: none;
}

.menu {
  display: flex;
  gap: 16px;
}

.menu a {
  color: #4b5563;
  text-decoration: none;
}

.menu a.router-link-exact-active {
  color: #0891b2;
  font-weight: bold;
}
</style>