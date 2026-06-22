<template>
  <div>
    <h2 class="mb-4">
      Detalhes do Chamado #{{ chamado?.id }}
    </h2>

    <div
      v-if="chamado && tecnico"
      class="card"
    >
      <div class="card-header fw-bold">
        {{ chamado.titulo }}
      </div>

      <div class="card-body">
        <p>
          <strong>Descrição:</strong>
          {{ chamado.descricao }}
        </p>

        <p>
          <strong>Status:</strong>
          {{ chamado.status }}
        </p>

        <p>
          <strong>Prioridade:</strong>
          {{ chamado.prioridade }}
        </p>

        <p>
          <strong>Data de criação:</strong>
          {{ chamado.dataCriacao }}
        </p>

        <hr>

        <p>
          <strong>Técnico responsável:</strong>
          {{ tecnico.nome }}
        </p>

        <p>
          <strong>Especialidade:</strong>
          {{ tecnico.especialidade }}
        </p>
      </div>
    </div>

    <div v-else>
      Carregando...
    </div>

    <button
      class="btn btn-secondary mt-4"
      @click="voltar"
    >
      ← Voltar para a lista
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'
import type { Chamado } from '../interfaces/Chamado'
import type { Tecnico } from '../interfaces/Tecnico'

const route = useRoute()
const router = useRouter()

const chamado = ref<Chamado | null>(null)
const tecnico = ref<Tecnico | null>(null)

async function buscarChamadoPorId() {
  const id = route.params.id

  const responseChamado = await axios.get(
    `http://localhost:3001/chamados/${id}`
  )

  chamado.value = responseChamado.data

  const responseTecnico = await axios.get(
    `http://localhost:3001/tecnicos/${chamado.value.tecnicoId}`
  )

  tecnico.value = responseTecnico.data
}

onMounted(buscarChamadoPorId)

function voltar() {
  router.push('/chamados')
}
</script>