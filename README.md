# Interactive-card-details-form


# 💳 Interactive Card Details Form

Uma aplicação web interativa de formulário para preenchimento e validação de dados de cartão de crédito em tempo real, construída com **HTML5**, **CSS3** e **JavaScript Vanilla**.

![Preview do Projeto]
![HTML5]
![CSS3]
![JavaScript]

---

## 📌 Sobre o Projeto

Este projeto é uma solução interativa para um formulário de cartão de crédito. Ele permite que o usuário insira os dados do seu cartão (Nome, Número, Mês/Ano de expiração e CVC) e veja as informações serem atualizadas em tempo real diretamente na renderização gráfica da frente e do verso do cartão.

---

## ✨ Funcionalidades

- 🔄 **Atualização Dinâmica (Live Preview):** Todos os dados inseridos nos campos do formulário são refletidos instantaneamente nos cartões virtuais.
- 🔢 **Formatação Automática de Número de Cartão:** Formatação dinâmica adicionando um espaço a cada 4 dígitos digitados (`0000 0000 0000 0000`).
- 🛑 **Validação de Formulário:** Validação dos campos obrigatórios e limites de caracteres para evitar dados incorretos.
- 🎉 **Modal de Sucesso:** Exibição de uma mensagem de confirmação/agradecimento após o envio válido do formulário.
- 🔄 **Reset do Formulário:** Ao clicar em *Continue* no modal, o formulário e os cartões retornam ao estado inicial.
- 📱 **Layout Responsivo:** Adaptação completa para telas de desktop, tablets e dispositivos móveis.

---

## 🚀 Tecnologias Utilizadas

- **HTML5:** Estruturação semântica do documento.
- **CSS3:**
  - Importação e estilização da tipografia **Space Grotesk** (Google Fonts).
  - Posicionamento com manipulação de CSS customizado e utilitários de exibição.
  - Media queries para suporte e responsividade em diferentes resoluções.
- **JavaScript (ES6+):**
  - Manipulação e atualização do DOM em tempo real.
  - Expressões Regulares (Regex) para tratamento e formatação do número do cartão.
  - Gerenciamento de eventos (`input`, `submit`, `click`, `DOMContentLoaded`).

---

## 📂 Estrutura de Arquivos

```text
.
├── assets/
│   ├── bg-main-desktop.png
│   ├── bg-card-front.png
│   ├── bg-card-back.png
│   ├── card-logo.svg
│   ├── icon-complete.svg
│   └── iconSite.png
├── index.html
├── style.css
├── script.js
└── README.md
