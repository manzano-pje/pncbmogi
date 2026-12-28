# PNCB — Diretório Municipal de Mogi das Cruzes

Site institucional do **Partido Nacional Cultural do Brasil (PNCB)** em Mogi das Cruzes (SP). A página está organizada para apresentar o diretório, demandas locais, iniciativas culturais e canais de contato.

## Roadmap de Evolução

- **Fase 1 — Landing page institucional:** estrutura para apresentação do diretório, _Mogi em Foco_, _Cultura em Movimento_ e contato. Textos, demandas, eventos e canais oficiais ficam em preparação até validação. O botão flutuante do WhatsApp não aparece enquanto não houver um número oficial configurado.
- **Fase 2 — Painel Administrativo:** integração com backend Java e PostgreSQL, autenticação e CRUD para gestão de demandas, protocolos e agenda cultural.
- **Fase 3 — Participação Popular e Filiação:** formulários públicos, fila de moderação, captação de voluntários/filiados e adequação à LGPD.

## Tecnologias e padrões

- **Frontend:** Vue 3 (Composition API) + Vite + TypeScript.
- **Estilização:** HTML e CSS com metodologia BEM e design tokens globais.
- **Arquitetura:** organização por funcionalidade; componentes compartilhados em `core/` e seções específicas em `modules/`.
- **Layout:** `Page` → `Section` → `Container`, com exceções apenas quando o layout específico exigir.
- **Hospedagem prevista:** Vercel.

## Estrutura atual

```text
src/
├── assets/styles/                 # Reset, tokens e estilos globais
├── core/
│   ├── components/                # Page, Section, Container, BaseButton e contatos
│   └── config/
│       └── contact.config.ts      # Canais oficiais (preencher após validação)
├── modules/
│   ├── home/
│   │   ├── components/            # Cabeçalho, hero, apresentação, contato e rodapé
│   │   └── views/                 # HomeView
│   ├── demandas/views/            # Seção Mogi em Foco
│   └── cultura/views/             # Seção Cultura em Movimento
├── App.vue
└── main.ts
```

As seções de demandas e cultura exibem estados de conteúdo em preparação. Não há mocks de registros nem integração com API até que os dados e contratos sejam definidos; serviços e composables devem ser criados quando houver dados ou regras de negócio que os justifiquem.

## Esteira planejada de status

Quando houver demandas validadas, os status públicos previstos são:

```bash
npm install
npm run dev
npm run build
```

Diretório Municipal de Mogi das Cruzes — [Partido Nacional Cultural do Brasil (PNCB)](https://pncbmogi.org.br/).
