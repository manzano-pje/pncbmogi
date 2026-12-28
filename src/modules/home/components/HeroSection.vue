/* =================================================================================== Módulo: Home/
Components Descrição: Seção Hero (primeira dobra) da Landing Page do PNCB Mogi das Cruzes. Nota: A
imagem /hero.webp é servida diretamente da pasta public/ sem importação.
=================================================================================== */
<template>
  <section id="inicio" class="hero" aria-labelledby="hero-title">
    <!-- Lado Esquerdo: Conteúdo (Título, Subtítulo e CTA) -->
    <div class="hero__content-wrapper">
      <div class="hero__content">
        <h1 id="hero-title" class="hero__title">Um novo olhar para Mogi das Cruzes</h1>

        <p class="hero__subtitle">
          Construindo propostas reais, ouvindo as comunidades e valorizando nossa identidade
          cultural. Juntos por uma Mogi mais forte, transparente e participativa.
        </p>

        <div class="hero__actions">
          <a href="#contato" class="hero__cta"> Quero Participar </a>
        </div>
      </div>
    </div>

    <!-- Lado Direito: Imagem ocupando ~50% da tela, sem margens, com fade -->
    <div class="hero__media">
      <img
        src="../../../../public/hero.webp"
        alt="Mosaico com marcos de Mogi das Cruzes: Theatro Vasques, Pico do Urubu e Igreja de Nossa Senhora da Piedade em Quatinga"
        class="hero__image"
      />
      <div class="hero__media-fade" aria-hidden="true"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
// Seção puramente institucional na Fase 1.
// Caso o CTA ou os textos passem a vir de CMS/API na Fase 2,
// eles podem ser recebidos via props ou composable aqui.
</script>

<style src="./HeroSection.css"></style>
