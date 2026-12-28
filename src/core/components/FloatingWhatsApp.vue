/*
==========================================================================

 Módulo: Core / Components
 Descrição: Atalho flutuante para contato via WhatsApp.
 Nota: Não é renderizado enquanto o número oficial não estiver configurado.

==========================================================================
*/
<template>
  <a
    v-if="whatsappUrl"
    :href="whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="floating-whatsapp"
    :aria-label="`Abrir conversa no WhatsApp: ${label}`"
  >
    <svg class="floating-whatsapp__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2ZM17.85 16.09C17.61 16.77 16.45 17.39 15.88 17.48C15.37 17.56 14.71 17.59 13.99 17.36C13.55 17.22 12.99 17.04 12.27 16.73C9.24 15.42 7.26 12.35 7.11 12.15C6.96 11.95 5.88 10.51 5.88 9.02C5.88 7.53 6.66 6.8 6.94 6.5C7.22 6.2 7.55 6.12 7.75 6.12C7.95 6.12 8.15 6.12 8.33 6.13C8.52 6.14 8.77 6.06 9.02 6.66C9.27 7.26 9.88 8.75 9.95 8.9C10.02 9.05 10.07 9.23 9.97 9.43C9.87 9.63 9.82 9.75 9.67 9.93C9.52 10.1 9.35 10.32 9.22 10.45C9.07 10.6 8.91 10.76 9.09 11.06C9.27 11.36 9.88 12.35 10.78 13.15C11.94 14.18 12.92 14.5 13.22 14.65C13.52 14.8 13.7 14.78 13.87 14.58C14.05 14.38 14.62 13.7 14.82 13.4C15.02 13.1 15.22 13.15 15.5 13.25C15.78 13.35 17.27 14.08 17.57 14.23C17.87 14.38 18.07 14.46 18.14 14.58C18.22 14.71 18.22 15.41 17.85 16.09Z"
        fill="currentColor"
      />
    </svg>
    <span class="floating-whatsapp__label">{{ label }}</span>
  </a>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CONTACT_CONFIG, buildWhatsAppUrl } from '@/core/config/contact.config'

/* 
======================================================
   PROPRIEDADES E URL DE CONTATO
====================================================== 
*/
interface FloatingWhatsAppProps {
  message?: string
  label?: string
}

const props = withDefaults(defineProps<FloatingWhatsAppProps>(), {
  message: CONTACT_CONFIG.whatsapp.defaultMessage,
  label: CONTACT_CONFIG.whatsapp.label,
})

const whatsappUrl = computed(() => buildWhatsAppUrl(props.message))
</script>

<style scoped src="./FloatingWhatsApp.css"></style>
