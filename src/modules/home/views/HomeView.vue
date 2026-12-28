/* ########################################################################## # # Módulo: Home
/Views # Descrição: Reúne e ordena todas as seções institucionais da Landing Page. # Nota
(opcional): Imports das demais seções permanecem comentados para # manter o build limpo enquanto
cada componente é gerado. #
########################################################################## */

<template>
  <Page>
    <template #header>
      <AppHeader />
      <HeroSection />
    </template>

    <!--
      Seções futuras da Landing Page (descomentar conforme forem criadas):
      
      <QuemSomosSection />
      <DemandasSection />
      <CulturaSection />
      <CtaFinalSection />
    -->

    <template #footer>
      <!-- <AppFooter /> -->
    </template>
  </Page>

  <FloatingWhatsApp />
</template>

<script setup lang="ts">
/* ======================================================
   COMPONENTES BASE (CORE)
   Blocos estruturais e elementos globais reaproveitáveis.
====================================================== */
import Page from '@/core/components/Page.vue'
import FloatingWhatsApp from '@/core/components/FloatingWhatsApp.vue'

/* ======================================================
   SEÇÕES DA LANDING PAGE (HOME)
   Componentes institucionais exclusivos da LP.
====================================================== */
import AppHeader from '@/core/components/AppHeader.vue'
import HeroSection from '../components/HeroSection.vue'
// import QuemSomosSection from '../components/QuemSomosSection.vue';
// import CtaFinalSection from '../components/CtaFinalSection.vue';
// import AppFooter from '../components/AppFooter.vue';

/* ======================================================
   MÓDULOS DE DOMÍNIO (DEMANDAS E CULTURA)
   Conectados aos mocks na Fase 1 e prontos para API na Fase 2.
====================================================== */
// import DemandasSection from '@/modules/demandas/views/DemandasSection.vue';
// import CulturaSection from '@/modules/cultura/views/CulturaSection.vue';
</script>
