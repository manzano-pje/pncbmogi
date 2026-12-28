<!--
##########################################################################
#
# Módulo: Demandas / Views
# Descrição: Seção "Mogi em Foco – Problemas e Soluções" com esteira de
# status, grade de até 3 cards mockados e modal completo com fechamento
# exclusivo pelo botão Fechar ou tecla ESC.
#
##########################################################################
-->
<template>
  <Section id="mogi-em-foco" class="demandas">
    <Container>
      <!-- Cabeçalho da Seção -->
      <header class="demandas__header">
        <span class="demandas__eyebrow"> MOGI EM FOCO – PROBLEMAS E SOLUÇÕES </span>
        <h2 class="demandas__title">Mapeamento de Problemas e Soluções</h2>
        <p class="demandas__subtitle">
          Transparência total. Cada demanda mapeada na cidade segue um fluxo público de
          acompanhamento.
        </p>
      </header>

      <!-- Legenda / Esteira Visual de Status -->
      <div
        class="demandas__timeline"
        role="list"
        aria-label="Etapas de acompanhamento das demandas"
      >
        <template v-for="(etapa, index) in etapasStatus" :key="etapa.status">
          <div class="demandas__stage" role="listitem">
            <span
              class="demandas__dot"
              :class="`demandas__dot--${etapa.status}`"
              aria-hidden="true"
            ></span>
            <span class="demandas__stage-label" :class="`demandas__stage-label--${etapa.status}`">
              {{ etapa.label }}
            </span>
          </div>

          <ArrowRight
            v-if="index < etapasStatus.length - 1"
            class="demandas__arrow"
            :size="16"
            aria-hidden="true"
          />
        </template>
      </div>

      <!-- Grade de Cards (máximo 3 na página) -->
      <div class="demandas__grid">
        <article v-for="item in cardsDestaque" :key="item.id" class="demanda-card">
          <div class="demanda-card__top">
            <h3 class="demanda-card__title">{{ item.problema }}</h3>
            <span class="demanda-card__badge" :class="`demanda-card__badge--${item.situacao}`">
              <span
                class="demanda-card__badge-dot"
                :class="`demanda-card__badge-dot--${item.situacao}`"
                aria-hidden="true"
              ></span>
              {{ obterLabelStatus(item.situacao) }}
            </span>
          </div>

          <div class="demanda-card__meta">
            <span class="demanda-card__category">{{ item.categoria }}</span>
            <span class="demanda-card__location">
              <MapPin :size="14" aria-hidden="true" />
              {{ item.bairro }}
            </span>
          </div>

          <p class="demanda-card__description">
            {{ item.descricao }}
          </p>
        </article>
      </div>

      <!-- Rodapé Condicional: botão "Ver mais" se > 3 cards -->
      <footer class="demandas__footer">
        <BaseButton
          v-if="temMaisCards"
          type="button"
          variant="outline-dark"
          size="md"
          @click="abrirModal"
        >
          Ver mais
        </BaseButton>

        <p v-else class="demandas__note">
          Novas pautas serão atualizadas conforme o andamento dos trabalhos.
        </p>
      </footer>
    </Container>

    <!-- Modal com todas as demandas (fecha apenas via botão Fechar ou ESC) -->
    <Teleport to="body">
      <div
        v-if="modalAberto"
        class="demandas-modal__backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="demandas-modal-title"
      >
        <div class="demandas-modal">
          <header class="demandas-modal__header">
            <span class="demandas-modal__eyebrow"> MOGI EM FOCO – PROBLEMAS E SOLUÇÕES </span>
            <h3 id="demandas-modal-title" class="demandas-modal__title">
              Todas as Pautas Mapeadas
            </h3>
          </header>

          <div class="demandas-modal__body">
            <div class="demandas-modal__grid">
              <article v-for="item in demandas" :key="item.id" class="demanda-card">
                <div class="demanda-card__top">
                  <h4 class="demanda-card__title">{{ item.problema }}</h4>
                  <span
                    class="demanda-card__badge"
                    :class="`demanda-card__badge--${item.situacao}`"
                  >
                    <span
                      class="demanda-card__badge-dot"
                      :class="`demanda-card__badge-dot--${item.situacao}`"
                      aria-hidden="true"
                    ></span>
                    {{ obterLabelStatus(item.situacao) }}
                  </span>
                </div>

                <div class="demanda-card__meta">
                  <span class="demanda-card__category">{{ item.categoria }}</span>
                  <span class="demanda-card__location">
                    <MapPin :size="14" aria-hidden="true" />
                    {{ item.bairro }}
                  </span>
                </div>

                <p class="demanda-card__description">
                  {{ item.descricao }}
                </p>
              </article>
            </div>
          </div>

          <footer class="demandas-modal__footer">
            <BaseButton type="button" variant="primary" size="md" @click="fecharModal">
              Fechar
            </BaseButton>
          </footer>
        </div>
      </div>
    </Teleport>
  </Section>
</template>

<script setup lang="ts">
import { ArrowRight, MapPin } from 'lucide-vue-next'
import Section from '@/core/components/Section.vue'
import Container from '@/core/components/Container.vue'
import BaseButton from '@/core/components/BaseButton.vue'
import { useDemandas } from '../composables/useDemandas'

const {
  demandas,
  cardsDestaque,
  temMaisCards,
  etapasStatus,
  modalAberto,
  obterLabelStatus,
  abrirModal,
  fecharModal,
} = useDemandas()
</script>

<style scoped src="./DemandasSection.css"></style>
