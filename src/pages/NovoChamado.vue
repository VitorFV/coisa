<template>
  <div>
    <h2 class="mb-4">Abrir Novo Chamado</h2>

    <div
      v-if="enviado"
      class="alert alert-success"
    >
      Chamado aberto com sucesso!
    </div>

    <form @submit.prevent="enviarChamado">
      <div class="mb-3">
        <label class="form-label">
          Título
        </label>

        <input
          type="text"
          class="form-control"
          v-model="titulo"
          required
        />
      </div>

      <div class="mb-3">
        <label class="form-label">
          Descrição
        </label>

        <textarea
          class="form-control"
          rows="4"
          v-model="descricao"
          required
        ></textarea>
      </div>

      <div class="mb-3">
        <label class="form-label">
          Prioridade
        </label>

        <select
          class="form-select"
          v-model="prioridade"
        >
          <option>Alta</option>
          <option>Média</option>
          <option>Baixa</option>
        </select>
      </div>

      <div class="mb-3">
        <label class="form-label">
          Técnico responsável
        </label>

        <select
          class="form-select"
          v-model="tecnicoId"
          required
        >
          <option :value="null">
            Selecione um técnico
          </option>

          <option
            v-for="tecnico in tecnicos"
            :key="tecnico.id"
            :value="tecnico.id"
          >
            {{ tecnico.nome }}
          </option>
        </select>
      </div>

      <button
        type="submit"
        class="btn btn-primary"
      >
        Abrir Chamado
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'
import type { Tecnico } from '../interfaces/Tecnico'

const router = useRouter()

const titulo = ref('')
const descricao = ref('')
const prioridade = ref('Alta')
const tecnicoId = ref<number | null>(null)

const enviado = ref(false)

const tecnicos = ref<Tecnico[]>([])

async function buscarTecnicos() {
  const response = await axios.get(
    'http://localhost:3001/tecnicos'
  )

  tecnicos.value = response.data
}

onMounted(buscarTecnicos)

async function enviarChamado() {
  const novoChamado = {
    titulo: titulo.value,
    descricao: descricao.value,
    prioridade: prioridade.value,
    tecnicoId: tecnicoId.value,
    status: 'Aberto',
    dataCriacao: new Date().toISOString().split('T')[0]
  }

  await axios.post(
    'http://localhost:3001/chamados',
    novoChamado
  )

  enviado.value = true

  setTimeout(() => {
    router.push('/chamados')
  }, 1500)
}
</script>