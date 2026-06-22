<template>
  <nav class="navbar navbar-expand navbar-dark bg-dark px-4">
    <RouterLink class="navbar-brand fw-bold" to="/">
      🛠 TechSupport
    </RouterLink>

    <div class="navbar-nav">
      <RouterLink class="nav-link" to="/chamados">
        Chamados
      </RouterLink>

      <RouterLink class="nav-link" to="/chamados/novo">
        Novo Chamado
      </RouterLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
// Nenhuma lógica necessária
</script>