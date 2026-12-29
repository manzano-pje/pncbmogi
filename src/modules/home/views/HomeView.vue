/* ========================================================================== Módulo: Home / Views
Descrição: Monta a landing page com as seções institucionais e de domínio. Nota: O AppHeader é
mantido sem alterações visuais neste lote.
========================================================================== */
<template>
  <Page>
    <template #header>
      <AppHeader />
    </template>

    <HeroSection />
    <QuemSomosSection />
    <DemandasSection />

    <!-- <CulturaSection /> -->
    <!-- <ContactSection /> -->

    <!-- <template #footer>
      <AppFooter />
    </template>  -->
  </Page>

  <FloatingWhatsApp />
</template>

<script setup lang="ts">
/* 
======================================================
   ESTRUTURA GLOBAL
====================================================== 
*/
import Page from '@/core/components/Page.vue'
import AppHeader from '@/core/components/AppHeader.vue'
import FloatingWhatsApp from '@/core/components/FloatingWhatsApp.vue'

/* 
======================================================
   SEÇÕES DA LANDING PAGE
====================================================== 
*/
import HeroSection from '@/modules/home/components/HeroSection.vue'
import QuemSomosSection from '@/modules/home/components/QuemSomosSection.vue'
import DemandasSection from '@/modules/home/components/DemandasSection.vue'
// import CulturaSection from '@/modules/cultura/views/CulturaSection.vue'
// import ContactSection from '@/modules/home/components/ContactSection.vue'
</script>
