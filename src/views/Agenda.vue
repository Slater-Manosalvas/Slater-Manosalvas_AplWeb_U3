<template>
  <section class="seccion">
    <h2>Agenda Destacada (Desde la API)</h2>
    
    <div v-if="cargando" class="estado">Cargando datos de la API...</div>
    <div v-else-if="error" class="estado error">{{ error }}</div>
    <div v-else-if="productos.length === 0" class="estado">No hay eventos disponibles.</div>
    
    <div v-else class="tarjetas-container">
      <article v-for="prod in productos" :key="prod.id" class="tarjeta">
        <h3>{{ prod.nombre }}</h3>
        <p>Precio: ${{ prod.precio }}</p>
        <p>Stock: {{ prod.stock }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { obtenerProductos } from '../services/api'

const productos = ref([])
const cargando = ref(true)
const error = ref(null)
let controller = null

onMounted(async () => {
  controller = new AbortController()
  try {
    const data = await obtenerProductos(controller.signal)
    if (data) productos.value = data.data
  } catch (err) {
    error.value = "Hubo un problema. Asegúrate de que Node.js esté corriendo."
  } finally {
    cargando.value = false
  }
})

onUnmounted(() => {
  if (controller) controller.abort()
})
</script>