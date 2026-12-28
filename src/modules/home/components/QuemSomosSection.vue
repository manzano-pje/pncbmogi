<template>
  <Section
    id="quem-somos"
    spacing="sm"
    variant="default"
    aria-labelledby="quem-somos-title"
    class="quem-somos"
  >
    <Container>
      <!-- Cabeçalho institucional da seção -->
      <header class="quem-somos__header">
        <span class="quem-somos__tag">Quem somos</span>
        <h2 id="quem-somos-title" class="quem-somos__title">Nossa missão em Mogi</h2>
        <p class="quem-somos__subtitle">
          Um diretório construído por quem vive e conhece os desafios de Mogi das Cruzes
        </p>
      </header>

      <!-- Área dos Cards: Grid estático (<= 3) ou Carrossel com setas (> 3) -->
      <div class="quem-somos__carousel" :class="{ 'quem-somos__carousel--scrollable': temRolagem }">
        <button
          v-if="temRolagem"
          type="button"
          class="quem-somos__nav quem-somos__nav--prev"
          :disabled="!podeRolarEsquerda"
          aria-label="Ver card anterior"
          @click="rolarTrilha('prev')"
        >
          <ChevronLeft :size="20" aria-hidden="true" />
        </button>

        <div
          ref="trilhaRef"
          class="quem-somos__track"
          :class="{ 'quem-somos__track--carousel': temRolagem }"
          @scroll="atualizarEstadoSetas"
        >
          <article v-for="card in cards" :key="card.id" class="quem-somos__card">
            <div class="quem-somos__icon-box" aria-hidden="true">
              <component :is="card.icone" :size="24" :stroke-width="2" />
            </div>

            <h3 class="quem-somos__card-title">{{ card.titulo }}</h3>
            <p class="quem-somos__card-subtitle">{{ card.subtitulo }}</p>
          </article>
        </div>

        <button
          v-if="temRolagem"
          type="button"
          class="quem-somos__nav quem-somos__nav--next"
          :disabled="!podeRolarDireita"
          aria-label="Ver próximo card"
          @click="rolarTrilha('next')"
        >
          <ChevronRight :size="20" aria-hidden="true" />
        </button>
      </div>
    </Container>
  </Section>
</template>

<script setup lang="ts">
/*
##########################################################################
#
# Módulo: Home / Components
# Descrição: Componente visual da seção "Quem somos", conectado ao composable useQuemSomos.
#
##########################################################################
*/
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'
import Section from '@/core/components/Section.vue'
import Container from '@/core/components/Container.vue'
import { useQuemSomos } from '../composables/useQuemSomos'

const {
  cards,
  trilhaRef,
  temRolagem,
  podeRolarEsquerda,
  podeRolarDireita,
  atualizarEstadoSetas,
  rolarTrilha,
} = useQuemSomos()
</script>

<style scoped src="./QuemSomosSection.css"></style>
