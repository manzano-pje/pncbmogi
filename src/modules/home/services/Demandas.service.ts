/*
##########################################################################
#
# Módulo: Demandas / Services
# Descrição: Camada de acesso a dados das pautas de Mogi das Cruzes.
# Nota: @note Na Fase 2, substituir o retorno mockado por GET /demandas.
#
##########################################################################
*/

import type { DemandaDTO, EtapaStatusMeta } from '../types/Demandas.types'

/* ======================================================
   ESTEIRA DE STATUS
   Define a ordem e o rótulo exibidos na legenda e nos badges.
====================================================== */
export const ETAPAS_STATUS: ReadonlyArray<EtapaStatusMeta> = [
  { status: 'identificado', label: 'Identificado' },
  { status: 'em-estudo', label: 'Em Estudo' },
  { status: 'protocolado', label: 'Protocolado' },
  { status: 'resolvido', label: 'Resolvido' },
]

/* ======================================================
   DADOS MOCKADOS (FASE 1)
   TODO: Substituir por chamada HTTP na API na Fase 2.
====================================================== */
const DEMANDAS_MOCK: ReadonlyArray<DemandaDTO> = [
  {
    id: '1',
    problema: 'Sinalização e Fluxo Viário em Áreas Escolares',
    situacao: 'em-estudo',
    categoria: 'Mobilidade',
    bairro: 'Centro / Vila Oliveira',
    descricao:
      'Diagnóstico de pontos críticos em horários de pico escolar para melhoria de tráfego e segurança.',
  },
  {
    id: '2',
    problema: 'Iluminação e Zeladoria de Praças Públicas',
    situacao: 'identificado',
    categoria: 'Zeladoria',
    bairro: 'César de Souza',
    descricao:
      'Levantamento de trechos com baixa iluminação para encaminhamento de pedido de manutenção.',
  },
  {
    id: '3',
    problema: 'Acesso a Equipamentos Culturais nos Bairros',
    situacao: 'em-estudo',
    categoria: 'Cultura',
    bairro: 'Jundiapeba / Braz Cubas',
    descricao:
      'Mapeamento de coletivos locais para descentralização de oficinas e eventos comunitários.',
  },
  {
    id: '4',
    problema: 'Drenagem e Manutenção de Calçadas no Entorno da Estação',
    situacao: 'protocolado',
    categoria: 'Infraestrutura',
    bairro: 'Braz Cubas',
    descricao:
      'Vistoria técnica de pontos de acúmulo de água em dias de chuva para encaminhamento de melhorias.',
  },
]

export async function listarDemandas(): Promise<DemandaDTO[]> {
  return [...DEMANDAS_MOCK]
}
