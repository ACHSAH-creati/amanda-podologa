# Project Plan

**Status**: Planning
**Created**: 2026-12-02
**Mode**: AUGMENT

---

## 1. Project Overview

**Goal**: Aprimorar e consolidar o site institucional responsivo da Amanda Rangel Podologia em português, com apresentação dos serviços, identidade acolhedora, mídia local, redes sociais, contato pelo WhatsApp e agendamento online.

**App Type**: Static + API

**API Login**: No

**Mode**: AUGMENT

**Deployment Plan**: No deployment plan found

---

## 2. Frontend — Web App

| Component | Technology |
|-----------|-----------|
| **Language** | JavaScript |
| **Framework** | HTML, CSS e JavaScript |
| **Package Manager** | npm |
| **Test Runner** | jest |
| **Mocking Library** | jest.mock |
| **Test Command** | npm test |

---

## 3. Services Required

| Azure Service | Role in App | Environment Variable | Default Value (Local) | Classification |
|---------------|------------|---------------------|----------------------|----------------|
| Blob Storage | Armazenar imagens e vídeos do site para entrega via CDN ou hospedagem estática | STORAGE_CONNECTION_STRING | UseDevelopmentStorage=true | Enhancement |
| Azure Static Web Apps | Hospedar o site estático e publicar as quatro páginas no Azure | — | Local file server / Live Server | Enhancement |

---

## 4. Prerequisites

### Run

| Tool | Service(s) | Installed | Version |
|------|-----------|-----------|---------|
| Node.js | frontend | ✅ | v24.22.0 |
| npm | frontend | ✅ | 11.19.1 |

### Debug

| Tool | Service(s) | Installed | Version |
|------|-----------|-----------|---------|
| Chrome | frontend | ✅ | Detected at C:\Program Files\Google\Chrome\Application\chrome.exe |
| Live Server (`ritwickdey.LiveServer`) | frontend | ✅ | 5.7.10 |
| Docker | Blob Storage | ❓ | Not confirmed in the initial scan |
| Docker Compose | Blob Storage | ❓ | Not confirmed in the initial scan |

---

## 5. Design System & UI

**Component Library**: Pico.css
**Style Direction**: Visual clean, acolhedor e profissional, com referências a cuidado podológico, tons naturais e hierarquia editorial suave. Preferir recuos generosos, cantos equilibrados e sombras discretas.
**Typography**: DM Sans, Playfair Display

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `primary` | `#4A6754` | Botões principais, links ativos e elementos de navegação |
| `accent`  | `#EAC75C` | Destaques, selos e chamadas visuais |
| `surface` | `#F7F8F3` | Fundo geral das páginas e cartões |
| `text`    | `#29352E` | Títulos e texto principal |
| `muted`   | `#6F7770` | Textos secundários e legendas |
| `border`  | `#E4E8E1` | Divisores, bordas de cartões e campos |

### Pages

| Page | Route | Purpose | Layout |
|------|-------|---------|--------|
| Início | `/` | Apresentar Amanda, o cuidado oferecido e encaminhar para serviços e contato | header, hero, grid, footer |
| Sobre Amanda | `/sobre.html` | Mostrar a trajetória, abordagem profissional e apresentação humana | header, hero, two-column(a+b), footer |
| Serviços | `/servicos.html` | Apresentar cuidados, serviços e formas de atendimento | header, hero, card-list, actions, footer |
| Contato | `/contato.html` | Exibir horário, Instagram, TikTok, Facebook, WhatsApp e agendamento | header, hero, form, action-bar, footer |

### Sample Content

```
Início — cuidado:
| Serviço | Destaque | Encaminhamento |
| Podologia clínica | Cuidado atento aos pés | Conheça os serviços |
| Atendimento acolhedor | Presença e escuta | Converse pelo WhatsApp |
| Seguindo com leveza | Bem-estar no dia a dia | Cuidado em cada passo |

Sobre Amanda — apresentação:
Nome: Amanda Rangel
Área: Podologia
Local: Duque de Caxias, RJ
Abordagem: cuidado profissional, acolhedor e respeitoso

Serviços — atendimento:
| Atendimento | Público | Formato |
| Consulta de podologia | Adultos | Individual |
| Cuidados preventivos | Pacientes recorrentes | Individual |
| Pacote com 3 atendimentos | Clientes assíduos | Pacote |
| Pacote com 5 atendimentos | Clientes assíduos | Pacote |

Contato — horário e canais:
Horário: segunda a sexta, das 7h às 19h
WhatsApp: CTA sem número público exibido
Instagram: link para a página oficial
TikTok: link para a página oficial
Facebook: link para a página oficial
Agendamento: CTA para o fluxo de agendamento online
```

---

## 6. Project Structure

```
Amanda Podologa/
├── index.html
├── sobre.html
├── servicos.html
├── contato.html
├── styles.css
├── script.js
├── midias/
│   ├── logo.png
│   ├── consulta M.jpg
│   ├── calcanhas sendo lixados.mp4
│   └── pés bonitos.mp4
└── .azure/
    ├── requirements.json
    └── project-plan.md
```

---

## 7. Route Definitions

| # | Method | Path | Description | Request Body | Response Body | Status Codes |
|---|--------|------|-------------|-------------|--------------|-------------|
| 1 | GET | `/` | Página inicial institucional | — | Página HTML | 200, 404 |
| 2 | GET | `/sobre.html` | Trajetória e abordagem de Amanda | — | Página HTML | 200, 404 |
| 3 | GET | `/servicos.html` | Serviços e formas de atendimento | — | Página HTML | 200, 404 |
| 4 | GET | `/contato.html` | Horários e canais de contato | — | Página HTML | 200, 404 |

---

## 8. Next Steps

1. Run **azure-project-scaffold** to execute this plan
2. Run **azure-project-integrate** to wire the frontend to live data, smoke-test the backend, and create the migrations
3. Run **azure-debug-plan** → **azure-debug-generate** for Docker emulators and VS Code debugging
4. Run the **azure-deploy** agent when ready; it uses **azure-app-onboard** for architecture, cost estimation, IaC generation, provisioning, and health verification
