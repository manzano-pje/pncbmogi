/*
##########################################################################
#
# Módulo: Home / Types
# Descrição: Contratos de dados da seção institucional "Quem somos".
#
##########################################################################
*/
import type { Component } from 'vue'

export type MissaoIconeKey = 'escuta' | 'propostas' | 'cultura'

export interface MissaoCardDTO {
  id: number
  titulo: string
  subtitulo: string
  icone: MissaoIconeKey
}

export interface MissaoCardView extends Omit<MissaoCardDTO, 'icone'> {
  icone: Component
}
