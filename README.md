# PNCB — Diretório Municipal de Mogi das Cruzes

Site institucional e plataforma evolutiva do **Partido Nacional Cultural do Brasil (PNCB)** em Mogi das Cruzes (SP). O projeto nasce focado em presença digital _premium_, transparência no acompanhamento de pautas locais e valorização da cultura mogiana.

---

## 🎯 Roadmap de Evolução

O projeto está estruturado em 3 fases independentes para permitir crescimento sem reescrever o frontend:

- **Fase 1 (Atual) — Landing Page Institucional:** Apresentação do diretório, seção _Mogi em Foco — Problemas e Soluções_ (com esteira visual de status), _Cultura em Movimento_ e canais de contato direto via WhatsApp.
- **Fase 2 — Painel Administrativo:** Integração com backend (Java + PostgreSQL) com autenticação e CRUD para gestão de demandas, atualização de status, anexos de protocolos e agenda cultural.
- **Fase 3 — Participação Popular e Filiação:** Formulários públicos para envio de relatos com fila de moderação, captação de voluntários/filiados e adequação à LGPD.

---

## 🛠️ Tecnologias e Padrões Arquiteturais

- **Frontend:** Vue 3 (Composition API) + Vite
- **Linguagem:** JavaScript
- **Estilização:** HTML + CSS puro com metodologia **BEM** (`.bloco__elemento--modificador`) e Design Tokens globais via variáveis CSS (`tokens.css`)
- **Arquitetura:** Modular por funcionalidade (_Feature-Based_) com camada de serviços isolada (`*.service.js`) para facilitar a troca de mocks pela API real na Fase 2
- **Hierarquia de layout:** `Page` → `Section` → `Container`
- **Hospedagem (Fase 1):** Vercel

---

## 📁 Estrutura de Pastas

```text
pncb-mogi/
├── public/                        # Arquivos estáticos públicos (favicon, robots.txt)
├── src/
│   ├── assets/                    # Imagens, logos oficiais e grafismos
│   │   ├── images/
│   │   └── styles/                # CSS Global e Design Tokens
│   │       ├── reset.css
│   │       ├── tokens.css         # Variáveis globais (:root com cores, espaçamentos, fontes)
│   │       └── global.css
│   │
│   ├── core/                      # Componentes e serviços globais
│   │   ├── components/            # Page, Section, Container, BaseButton, FloatingWhatsApp
│   │   └── services/
│   │       └── api.js             # [FASE 2] Configuração base da API (URL, token JWT)
│   │
│   ├── modules/                   # Módulos separados por domínio
│   │   ├── home/                  # Seções institucionais (Header, Hero, Quem Somos, Footer)
│   │   ├── demandas/              # "Mogi em Foco — Problemas e Soluções"
│   │   │   ├── components/        # DemandaCard, EsteiraStatus
│   │   │   ├── services/          # demandas.service.js (mock hoje / API na Fase 2)
│   │   │   ├── composables/       # useDemandas.js (regras de negócio e filtros)
│   │   │   └── views/             # DemandasSection e futura DemandasListView
│   │   ├── cultura/               # "Cultura em Movimento" (cards e futura agenda)
│   │   └── admin/                 # [FASE 2] Painel Administrativo
│   │
│   ├── router/
│   │   └── index.js               # Rotas da aplicação
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 📋 Esteira de Status (Mogi em Foco)

As demandas da região seguem um fluxo público de acompanhamento:

- 🔴 **Identificado:** Mapeado junto aos moradores de Mogi das Cruzes.
- 🟡 **Em Estudo:** Levantamento técnico e escuta ativa no bairro.
- 🟠 **Protocolado:** Ofício enviado à Câmara Municipal ou Prefeitura.
- 🟢 **Resolvido:** Ação concluída e validada pela comunidade.

---

## 🚀 Como executar localmente

```bash
# Instalar as dependências
npm install

# Iniciar o servidor de desenvolvimento
npm run dev

# Gerar o build de produção
npm run build
```

---

\*Diretório Municipal de Mogi das Cruzes — [Partido Nacional Cultural do Brasil (PNCB)](https://pmcbmogi.org.br/)
