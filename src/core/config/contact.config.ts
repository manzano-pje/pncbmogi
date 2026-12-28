/*
==========================================================================

 Módulo: Core / Config
 Descrição: Centraliza canais de contato oficiais usados pela interface.
 Nota: Preencher os dados somente após validação pelo diretório.

==========================================================================
*/

/* 
======================================================
   CONTRATOS DE CONTATO
====================================================== 
*/
export interface ContactConfig {
  whatsapp: {
    number: string | null
    defaultMessage: string
    label: string
  }
  social: {
    email: string | null
    instagramUrl: string | null
    nationalSiteUrl: string | null
  }
}

/* 
======================================================
   CONFIGURAÇÃO PROVISÓRIA
   Valores nulos mantêm canais não confirmados fora da interface.
====================================================== 
*/
export const CONTACT_CONFIG: ContactConfig = {
  whatsapp: {
    // TODO: preencher com o número oficial, apenas dígitos, antes da publicação.
    number: null,
    defaultMessage: 'Olá! Vim pelo site do PNCB Mogi das Cruzes e gostaria de participar.',
    label: 'Fale Conosco',
  },
  social: {
    // TODO: preencher somente após validar os canais oficiais.
    email: null,
    instagramUrl: null,
    nationalSiteUrl: null,
  },
}

/* 
======================================================
   CONSTRUÇÃO DA URL DE WHATSAPP
====================================================== 
*/
export function buildWhatsAppUrl(
  customMessage: string = CONTACT_CONFIG.whatsapp.defaultMessage,
): string | null {
  const { number } = CONTACT_CONFIG.whatsapp
  if (!number) return null

  const encodedText = encodeURIComponent(customMessage)
  return `https://wa.me/${number}?text=${encodedText}`
}
