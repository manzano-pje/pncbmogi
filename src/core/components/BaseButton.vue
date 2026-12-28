<template>
  <component
    :is="as"
    :type="as === 'button' ? type : undefined"
    :href="as === 'a' ? href : undefined"
    :disabled="as === 'button' ? disabled : undefined"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'btn--block': block }]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
/**
 * Módulo: Core / Components
 * Descrição: Botão reutilizável com suporte polimórfico (button ou link)
 * e 3 variantes alinhadas ao layout: primary, outline-light e secondary.
 */

interface BaseButtonProps {
  as?: 'button' | 'a'
  type?: 'button' | 'submit' | 'reset'
  href?: string
  variant?: 'primary' | 'outline-light' | 'secondary'
  size?: 'sm' | 'md' | 'lg'
  block?: boolean
  disabled?: boolean
}

withDefaults(defineProps<BaseButtonProps>(), {
  as: 'button',
  type: 'button',
  href: undefined,
  variant: 'primary',
  size: 'md',
  block: false,
  disabled: false,
})
</script>

<style scoped src="./BaseButton.css"></style>
