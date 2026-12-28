/*
##########################################################################
#
# Módulo: Home / Services
# Descrição: Camada de integração de dados da seção "Quem somos".
# Nota: @note MOCK (Fase 1). Na Fase 2, substituir pelo GET /home/missao via api.ts.
#
##########################################################################
*/
import type { MissaoCardDTO } from '../types/quemSomos.types'

const MISSAO_CARDS_MOCK: ReadonlyArray<MissaoCardDTO> = [
  {
    id: 1,
    titulo: 'Escuta ativa',
    subtitulo: 'Mapeamento permanente das necessidades de cada bairro com diálogo aberto',
    icone: 'escuta',
  },
  {
    id: 2,
    titulo: 'Propostas Viáveis',
    subtitulo: 'Soluções idôneas, cobrança e fiscalização responsável no legislativo e executivo',
    icone: 'propostas',
  },
  {
    id: 3,
    titulo: 'Valorização Cultural',
    subtitulo: 'Fomento às manifestações artísticas, tradições e patrimônio local',
    icone: 'cultura',
  },
  {
    id: 4,
    titulo: 'Desenvolvimento Sustentável',
    subtitulo:
      'Promoção de práticas econômicas e sociais que atendam às necessidades atuais sem comprometer as futuras',
    icone: 'cultura',
  },
]

/**
 * Retorna os pilares exibidos na seção "Quem somos".
 * TODO (Fase 2): trocar retorno fixo por chamada HTTP à API oficial.
 */
export async function listarMissaoCards(): Promise<MissaoCardDTO[]> {
  return [...MISSAO_CARDS_MOCK]
}
