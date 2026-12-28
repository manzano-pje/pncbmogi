<template>
  <div class="container" :class="{ 'container--narrow': narrow }">
    <slot />
  </div>
</template>

<script setup lang="ts">
/**
 * Módulo: Core / Components
 * Descrição: Limita a largura máxima de leitura e centraliza o conteúdo
 * horizontalmente com margens laterais responsivas.
 */

interface ContainerProps {
  narrow?: boolean
}

withDefaults(defineProps<ContainerProps>(), {
  narrow: false,
})
</script>

<style scoped src="./Container.css"></style>
