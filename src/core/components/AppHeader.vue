/* ########################################################################## # # Módulo: Home /
Components # Descrição: Cabeçalho institucional fixo com logotipo, identificação do # diretório,
navegação por âncoras, botão Fale Conosco e menu mobile. # Nota (opcional): Botão utiliza BaseButton
global com borda dourada. #
########################################################################## */

<template>
  <header class="header">
    <Container>
      <div class="header__inner">
        <!-- Lado Esquerdo: Logotipo + Identificação Oficial -->
        <a href="#inicio" class="header__brand" @click="fecharMenu">
          <img
            src="/logo.png"
            alt="Logotipo do Partido Nacional Cultural do Brasil"
            class="header__logo"
          />
          <div class="header__brand-text">
            <span class="header__party-name"> Partido Nacional Cultural do Brasil </span>
            <span class="header__directory"> Diretório Municipal de Mogi das Cruzes </span>
          </div>
        </a>

        <!-- Botão Mobile (Hambúrguer acessível) -->
        <button
          type="button"
          class="header__toggle"
          :class="{ 'header__toggle--active': menuAberto }"
          :aria-expanded="menuAberto"
          aria-controls="header-nav"
          aria-label="Abrir ou fechar menu de navegação"
          @click="alternarMenu"
        >
          <span class="header__toggle-bar"></span>
          <span class="header__toggle-bar"></span>
          <span class="header__toggle-bar"></span>
        </button>

        <!-- Menu Central + Botão Fale Conosco -->
        <div
          id="header-nav"
          class="header__menu-wrapper"
          :class="{ 'header__menu-wrapper--open': menuAberto }"
        >
          <nav class="header__nav" aria-label="Navegação principal">
            <ul class="header__nav-list">
              <li v-for="item in navItems" :key="item.href" class="header__nav-item">
                <a :href="item.href" class="header__nav-link" @click="fecharMenu">
                  {{ item.label }}
                </a>
              </li>
            </ul>
          </nav>

          <div class="header__actions">
            <BaseButton
              as="a"
              href="#contato"
              variant="outline-light"
              size="sm"
              class="header__cta"
              @click="fecharMenu"
            >
              Fale Conosco
            </BaseButton>
          </div>
        </div>
      </div>
    </Container>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import Container from '@/core/components/Container.vue'
import BaseButton from '@/core/components/BaseButton.vue'

/* ======================================================
   NAVEGAÇÃO PRINCIPAL
   Links âncora para as seções da Landing Page.
====================================================== */
interface NavItem {
  label: string
  href: string
}

const navItems: ReadonlyArray<NavItem> = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quem Somos', href: '#quem-somos' },
  { label: 'Mogi em Foco', href: '#mogi-em-foco' },
  { label: 'Cultura', href: '#cultura' },
  { label: 'Contato', href: '#contato' },
]

/* ======================================================
   ESTADO DO MENU MOBILE
   Controla abertura e fechamento do menu em telas menores.
====================================================== */
const menuAberto = ref<boolean>(false)

function alternarMenu(): void {
  menuAberto.value = !menuAberto.value
}

function fecharMenu(): void {
  menuAberto.value = false
}
</script>

<style scoped src="./AppHeader.css"></style>
