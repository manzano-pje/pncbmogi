/*
##########################################################################
#
# Módulo: Home / Composables
# Descrição: Centraliza estado reativo, mapeamento de ícones e regra de carrossel da seção "Quem somos".
#
##########################################################################
*/
import { computed, nextTick, onBeforeUnmount, onMounted, ref, type Component } from 'vue'
import { ClipboardCheck, Landmark, MessageSquareHeart } from 'lucide-vue-next'
import { listarMissaoCards } from '../services/quemSomos.service'
import type { MissaoCardView, MissaoIconeKey } from '../types/quemSomos.types'

const LIMITE_ESTATICO = 3

const MAPA_ICONES: Record<MissaoIconeKey, Component> = {
  escuta: MessageSquareHeart,
  propostas: ClipboardCheck,
  cultura: Landmark,
}

export function useQuemSomos() {
  const cards = ref<MissaoCardView[]>([])
  const trilhaRef = ref<HTMLElement | null>(null)
  const podeRolarEsquerda = ref<boolean>(false)
  const podeRolarDireita = ref<boolean>(false)

  /* ======================================================
     REGRA DE EXIBIÇÃO (GRID ESTÁTICO vs CARROSSEL)
     Exibe as setas somente quando houver mais de 3 cards.
  ====================================================== */
  const temRolagem = computed<boolean>(() => cards.value.length > LIMITE_ESTATICO)

  function atualizarEstadoSetas(): void {
    const el = trilhaRef.value
    if (!el || !temRolagem.value) {
      podeRolarEsquerda.value = false
      podeRolarDireita.value = false
      return
    }

    podeRolarEsquerda.value = el.scrollLeft > 1
    podeRolarDireita.value = el.scrollLeft + el.clientWidth < el.scrollWidth - 1
  }

  function rolarTrilha(direcao: 'prev' | 'next'): void {
    const el = trilhaRef.value
    if (!el) return

    const primeiroCard = el.querySelector<HTMLElement>('.quem-somos__card')
    const estilos = window.getComputedStyle(el)
    const gap = Number.parseFloat(estilos.columnGap) || 0
    const deslocamento = primeiroCard ? primeiroCard.offsetWidth + gap : el.clientWidth * 0.8
    el.scrollBy({
      left: direcao === 'next' ? deslocamento : -deslocamento,
      behavior: 'smooth',
    })
  }

  async function carregarCards(): Promise<void> {
    const resposta = await listarMissaoCards()
    cards.value = resposta.map((item) => ({
      ...item,
      icone: MAPA_ICONES[item.icone],
    }))
    await nextTick()
    atualizarEstadoSetas()
  }

  onMounted(() => {
    void carregarCards()
    window.addEventListener('resize', atualizarEstadoSetas)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('resize', atualizarEstadoSetas)
  })

  return {
    cards,
    trilhaRef,
    temRolagem,
    podeRolarEsquerda,
    podeRolarDireita,
    atualizarEstadoSetas,
    rolarTrilha,
  }
}
