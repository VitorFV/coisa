<template>
  <div>
    <h2 class="mb-4">Chamados Técnicos</h2>

    <table class="table table-bordered table-hover">
      <thead class="table-dark">
        <tr>
          <th>#</th>
          <th>Título</th>
          <th>Status</th>
          <th>Prioridade</th>
          <th>Data de Criação</th>
          <th>Ações</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="chamado in chamados"
          :key="chamado.id"
        >
          <td>{{ chamado.id }}</td>
          <td>{{ chamado.titulo }}</td>
          <td>{{ chamado.status }}</td>
          <td>{{ chamado.prioridade }}</td>
          <td>{{ chamado.dataCriacao }}</td>
          <td>
            <RouterLink
              :to="`/chamados/${chamado.id}`"
              class="btn btn-outline-primary btn-sm"
            >
              Ver detalhes
            </RouterLink>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import axios from 'axios'
import type { Chamado } from '../interfaces/Chamado'

const chamados = ref<Chamado[]>([])

async function buscarChamados() {
  const response = await axios.get(
    'http://localhost:3001/chamados'
  )

  chamados.value = response.data
}

onMounted(buscarChamados)
</script>