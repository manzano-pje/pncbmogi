/*
==========================================================================

 Módulo: Home / Components
 Descrição: Seção principal (hero) da landing page do PNCB Mogi das Cruzes.
 Nota: Reutiliza Container e BaseButton; a imagem fica em public/hero.webp.

==========================================================================
*/

<template>
  <section id="inicio" class="hero" aria-labelledby="hero-title">
    <!-- Lado Esquerdo: Conteúdo institucional alinhado à grade global -->
    <div class="hero__content-wrapper">
      <Container>
        <div class="hero__content">
          <h1 id="hero-title" class="hero__title">Um novo olhar para Mogi das Cruzes</h1>

          <p class="hero__subtitle">
            Transparência, escuta ativa e propostas reais para os bairros e para a cultura da nossa
            cidade. Conheça o diretório municipal do Partido Nacional Cultural do Brasil.
          </p>

          <div class="hero__actions">
            <BaseButton as="a" href="#contato" variant="primary" size="lg" class="hero__cta">
              Quero Participar
            </BaseButton>
          </div>
        </div>
      </Container>
    </div>

    <!-- Lado Direito: Mosaico /hero.webp sem margens com fade lateral -->
    <div class="hero__media">
      <img
        src="/hero.webp"
        alt="Mosaico com marcos de Mogi das Cruzes: Theatro Vasques, Pico do Urubu e Igreja de Nossa Senhora da Piedade em Quatinga"
        class="hero__image"
      />
      <div class="hero__media-fade" aria-hidden="true"></div>
    </div>
  </section>
</template>

<script setup lang="ts">
import Container from '@/core/components/Container.vue'
import BaseButton from '@/core/components/BaseButton.vue'
</script>

<style scoped src="./HeroSection.css"></style>
