<template>
  <section class="seccion">
    <h2>Contáctanos</h2>
    <form @submit.prevent="enviarFormulario">
      <div>
        <label for="nombre">Nombre completo:</label>
        <input type="text" id="nombre" v-model="form.nombre" required>
      </div>
      <div>
        <label for="email">Correo electrónico:</label>
        <input type="email" id="email" v-model="form.email" required>
      </div>
      <button type="submit">Enviar</button>
    </form>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({ nombre: '', email: '' })

const enviarFormulario = () => {
  alert(`Gracias ${form.value.nombre}, te contactaremos a ${form.value.email}`)
  form.value = { nombre: '', email: '' }
}
</script>