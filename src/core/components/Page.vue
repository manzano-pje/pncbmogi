<template>
  <div class="page">
    <slot name="header" />
    <main class="page__content">
      <slot />
    </main>
    <slot name="footer" />
  </div>
</template>

<script setup lang="ts">
/**
 * Módulo: Core / Components
 * Descrição: Envelopamento estrutural da página garantindo que o rodapé
 * permaneça sempre na base da viewport mesmo em telas com pouco conteúdo.
 */
</script>

<style scoped src="./Page.css"></style>
