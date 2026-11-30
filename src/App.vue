<template>
  <header>
    <h1>Festival de Tecnología 2026</h1>
    <nav>
      <router-link to="/">Inicio</router-link>
      <router-link to="/agenda">Agenda (API)</router-link>
      <router-link to="/contacto">Contacto</router-link>
    </nav>
  </header>

  <main>
    <router-view></router-view>
  </main>

  <footer>
    <p>&copy; 2026 Festival de Tecnología.</p>
  </footer>
</template>

<style>
:root { --azul: #4A90E2; --fondo: #F5F7FA; --texto: #333; }
body { font-family: Arial, sans-serif; background-color: var(--fondo); margin: 0; }
header { background-color: var(--azul); color: white; padding: 1rem; text-align: center; }
nav { display: flex; justify-content: center; gap: 15px; margin-top: 10px; }
nav a { color: white; text-decoration: none; font-weight: bold; }
.seccion { background: white; padding: 20px; margin: 20px; border-radius: 8px; }
.tarjetas-container { display: flex; gap: 15px; flex-wrap: wrap; }
.tarjeta { border: 1px solid #ccc; padding: 15px; border-radius: 8px; flex: 1 1 200px; }
.estado { text-align: center; font-weight: bold; padding: 20px; }
.error { color: red; }
</style>