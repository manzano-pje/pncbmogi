/*
==========================================================================

 Módulo: Core / Components
 Descrição: Botão reutilizável para ações e links, com variantes, estados
            de carregamento e suporte a foco por teclado.

==========================================================================
*/
<template>
  <component
    :is="props.as"
    :type="props.as === 'button' ? props.type : undefined"
    :href="props.as === 'a' && !isDisabled ? props.href : undefined"
    :disabled="props.as === 'button' ? isDisabled : undefined"
    :aria-disabled="props.as === 'a' && isDisabled ? 'true' : undefined"
    :aria-busy="props.loading ? 'true' : undefined"
    :aria-label="props.ariaLabel"
    :tabindex="props.as === 'a' && isDisabled ? -1 : undefined"
    :class="classes"
    @click="handleClick"
  >
    <span v-if="$slots['icon-left']" class="button__icon" aria-hidden="true">
      <slot name="icon-left" />
    </span>

    <span class="button__content">
      <slot />
    </span>

    <span v-if="props.loading" class="button__spinner" aria-hidden="true" />
    <span v-else-if="$slots['icon-right']" class="button__icon" aria-hidden="true">
      <slot name="icon-right" />
    </span>
  </component>
</template>

<script setup lang="ts">
import { computed } from 'vue'

/* 
======================================================
   CONTRATO DO COMPONENTE
   Mantém compatibilidade com botões nativos e links.
====================================================== 
*/
interface BaseButtonProps {
  as?: 'button' | 'a'
  href?: string
  type?: 'button' | 'submit' | 'reset'
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-light' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  block?: boolean
  ariaLabel?: string
}

const props = withDefaults(defineProps<BaseButtonProps>(), {
  as: 'button',
  type: 'button',
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false,
  fullWidth: false,
  block: false,
})

/* 
======================================================
   ESTADOS E EVENTOS
   Centraliza estado desabilitado e emissão de clique.
====================================================== 
*/
const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const isDisabled = computed(() => props.disabled || props.loading)

const classes = computed(() => [
  'button',
  `button--${props.variant}`,
  `button--${props.size}`,
  {
    'button--full': props.fullWidth || props.block,
    'button--disabled': isDisabled.value,
    'button--loading': props.loading,
  },
])

function handleClick(event: MouseEvent): void {
  if (isDisabled.value) {
    event.preventDefault()
    return
  }

  emit('click', event)
}
</script>

<style scoped src="./BaseButton.css"></style>
