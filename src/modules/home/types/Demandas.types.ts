/*
##########################################################################
#
# Módulo: Demandas / Types
# Descrição: Contratos de dados e metadados visuais da esteira de status
# para a seção "Mogi em Foco – Problemas e Soluções".
#
##########################################################################
*/

export type DemandaStatus = 'identificado' | 'em-estudo' | 'protocolado' | 'resolvido'

export interface DemandaDTO {
  id: string
  problema: string
  situacao: DemandaStatus
  categoria: string
  bairro: string
  descricao: string
}

export interface EtapaStatusMeta {
  status: DemandaStatus
  label: string
}
