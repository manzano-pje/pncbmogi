/*
##########################################################################
#
# Módulo: Demandas / Composables
# Descrição: Gerencia estado reativo, regra de exibição de até 3 cards
# e controle do modal de visualização completa (fechável via botão ou ESC).
#
##########################################################################
*/

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ETAPAS_STATUS, listarDemandas } from '../services/demandas.service'
import type { DemandaDTO, DemandaStatus } from '../types/demandas.types'

const LIMITE_DESTAQUES = 3

const LABELS_STATUS: Record<DemandaStatus, string> = {
  identificado: 'Identificado',
  'em-estudo': 'Em Estudo',
  protocolado: 'Protocolado',
  resolvido: 'Resolvido',
}

export function useDemandas() {
  const demandas = ref<DemandaDTO[]>([])
  const modalAberto = ref<boolean>(false)

  /* ======================================================
     REGRA DE EXIBIÇÃO (3 DESTAQUES vs BOTÃO "VER MAIS")
     Exibe no máximo 3 cards na seção e libera o modal se houver mais.
  ====================================================== */
  const cardsDestaque = computed<DemandaDTO[]>(() => demandas.value.slice(0, LIMITE_DESTAQUES))

  const temMaisCards = computed<boolean>(() => demandas.value.length > LIMITE_DESTAQUES)

  function obterLabelStatus(status: DemandaStatus): string {
    return LABELS_STATUS[status]
  }

  function abrirModal(): void {
    modalAberto.value = true
    document.body.style.overflow = 'hidden'
  }

  function fecharModal(): void {
    modalAberto.value = false
    document.body.style.overflow = ''
  }

  /* ======================================================
     FECHAMENTO EXCLUSIVO VIA BOTÃO OU TECLA ESC
  ====================================================== */
  function aoPressionarTecla(event: KeyboardEvent): void {
    if (event.key === 'Escape' && modalAberto.value) {
      fecharModal()
    }
  }

  async function carregarDemandas(): Promise<void> {
    demandas.value = await listarDemandas()
  }

  onMounted(() => {
    void carregarDemandas()
    window.addEventListener('keydown', aoPressionarTecla)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('keydown', aoPressionarTecla)
    document.body.style.overflow = ''
  })

  return {
    demandas,
    cardsDestaque,
    temMaisCards,
    etapasStatus: ETAPAS_STATUS,
    modalAberto,
    obterLabelStatus,
    abrirModal,
    fecharModal,
  }
}
