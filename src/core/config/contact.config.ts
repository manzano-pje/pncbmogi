/**
 * Módulo: Core / Config
 * Descrição: Centraliza os dados de contato do diretório para facilitar
 * alterações futuras sem precisar editar componentes visuais.
 * Nota: Atualizar com o número oficial definitivo antes da publicação.
 */

export interface ContactConfig {
  whatsapp: {
    number: string
    defaultMessage: string
    label: string
  }
  social: {
    email: string
    instagramUrl: string
    nationalSiteUrl: string
  }
}

export const CONTACT_CONFIG: ContactConfig = {
  whatsapp: {
    // Formato internacional sem símbolos: DDI (55) + DDD (11) + número
    number: '5511999999999',
    defaultMessage: 'Olá! Vim pelo site do PMCB Mogi das Cruzes e gostaria de participar.',
    label: 'Fale Conosco',
  },
  social: {
    email: 'contato@pmcbmogidascruzes.com.br',
    instagramUrl: 'https://instagram.com/',
    nationalSiteUrl: 'https://pmcbnacional.com.br/',
  },
}

/**
 * Monta a URL oficial da API do WhatsApp com mensagem pré-codificada.
 */
export function buildWhatsAppUrl(
  customMessage: string = CONTACT_CONFIG.whatsapp.defaultMessage,
): string {
  const encodedText = encodeURIComponent(customMessage)
  return `https://wa.me/${CONTACT_CONFIG.whatsapp.number}?text=${encodedText}`
}
