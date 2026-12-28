/*
##########################################################################
#
# Módulo: Root / Bootstrap
# Descrição: Ponto de entrada da aplicação. Carrega estilos globais na
# ordem correta (reset -> tokens -> global) e monta o app Vue 3.
# Nota (opcional): Vue Router e Pinia serão integrados apenas na Fase 2.
#
##########################################################################
*/

import { createApp } from 'vue'
import App from './App.vue'

import '@/assets/styles/reset.css'
import '@/assets/styles/tokens.css'
import '@/assets/styles/global.css'

createApp(App).mount('#app')
