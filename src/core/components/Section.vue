<template>
  <section :id="id" class="section" :class="[`section--${variant}`, `section--spacing-${spacing}`]">
    <slot />
  </section>
</template>

<script setup lang="ts">
/**
 * Módulo: Core / Components
 * Descrição: Padrão de seção com espaçamento vertical consistente e
 * suporte a variação de superfície (clara, alternada ou escura/institucional).
 */

interface SectionProps {
  id?: string
  variant?: 'default' | 'alt' | 'white' | 'dark'
  spacing?: 'sm' | 'md' | 'lg' | 'none'
}

withDefaults(defineProps<SectionProps>(), {
  id: undefined,
  variant: 'default',
  spacing: 'md',
})
</script>

<style scoped src="./Section.css"></style>
