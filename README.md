<div align="center">

  <img src="./public/domus.svg" alt="Domus" width="96" />

  # Domus

  **O seu condomínio na palma da sua mão**

  Plataforma web para comunicação, organização e gestão de condomínios.

  [Visitar projeto](#-como-executar) · [Funcionalidades](#-funcionalidades) · [Tecnologias](#-tecnologias) · [Documentação](#-links-do-projeto)

  ![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)
  ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
  ![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
  ![LocalStorage](https://img.shields.io/badge/Storage-LocalStorage-1E4736?style=for-the-badge)

</div>

---

## Sobre o projeto

O **Domus** facilita a rotina de síndicos e moradores reunindo comunicação, reservas e chamados em uma única aplicação.

Desenvolvido como parte do curso de **Análise e Desenvolvimento de Sistemas da UNIFESO**, em 2026.

<table>
  <tr>
    <td width="33%" valign="top">
      <h3>Comunicação centralizada</h3>
      Publicação de avisos, comentários e respostas para manter todos informados.
    </td>
    <td width="33%" valign="top">
      <h3>Gestão do condomínio</h3>
      Administração de moradores, funcionários e áreas comuns em um só lugar.
    </td>
    <td width="33%" valign="top">
      <h3>Acesso organizado</h3>
      Login por CPF, primeiro acesso e páginas internas protegidas por autenticação.
    </td>
  </tr>
</table>

---

## Funcionalidades

| Área | Recursos |
| --- | --- |
| **Painel** | Visão geral de avisos, reservas e chamados |
| **Avisos** | Publicação, consulta, comentários e respostas |
| **Reservas** | Calendário mensal e semanal, criação, edição e cancelamento |
| **Chamados** | Abertura de solicitações e acompanhamento por status |
| **Configurações** | Áreas comuns, moradores e funcionários |
| **Conta** | Cadastro do síndico, primeiro acesso e login por CPF |
| **Experiência** | Interface responsiva e suporte a tema claro e escuro |

---

## Tecnologias

| Categoria | Tecnologia |
| --- | --- |
| Interface | React 19 |
| Build e desenvolvimento | Vite 8 |
| Navegação | React Router 7 |
| Linguagem | JavaScript ES Modules |
| Estilização | CSS Modules |
| Ícones | Phosphor Icons |
| Notificações | React Toastify |
| Animações | ScrollReveal |
| Dados desta versão | LocalStorage do navegador |

---

## Como executar

### Pré-requisitos

- [Node.js](https://nodejs.org/) instalado
- npm disponível no terminal

### Instalação

```bash
npm install
npm run dev
```

Após iniciar o servidor, abra o endereço exibido pelo Vite. Por padrão:

```text
http://localhost:5173
```

### Primeiro acesso

1. Abra a aplicação e acesse a página inicial.
2. Clique em **Entrar** e selecione **Cadastrar administrador**.
3. Cadastre o administrador ou síndico responsável.
4. Em **Configurações > Moradores**, cadastre os moradores.
5. Cada morador deverá concluir o **Primeiro acesso** com o CPF cadastrado.
6. Depois, use CPF e senha para entrar no sistema.

> [!NOTE]
> O cadastro inicial do administrador fica disponível apenas enquanto não houver uma conta configurada.

---

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção em `dist/` |
| `npm run preview` | Serve o build localmente |
| `npm run lint` | Executa o Oxlint no projeto |

Para uma validação rápida antes de entregar ou publicar:

```bash
npm run lint
npm run build
```

---

## Estrutura do projeto

```text
src/
├── components/       # Componentes reutilizáveis
├── context/          # Autenticação e tema
├── hooks/            # Regras reutilizadas por funcionalidades
├── lib/              # Banco local e utilitários principais
├── pages/            # Páginas da aplicação
├── routes/           # Configuração de rotas
├── services/         # Serviços de dados
└── utils/            # Funções auxiliares
```

---

## Armazenamento de dados

Nesta versão, os dados são mantidos no **LocalStorage** do navegador. Os registros ficam associados ao navegador e ao dispositivo utilizados.

Não há sincronização entre dispositivos nem backend configurado. Limpar os dados do navegador pode remover cadastros, avisos, reservas e chamados armazenados.

---

## Links do projeto

- [Equipe no Figma](https://www.figma.com/team_invite/redeem/mQhKWlBjYvv9cELCJaPzS6?t=sLpujcU9LnoyxK9V-21)
- [Projeto no Figma](https://www.figma.com/design/Dfzm3rlBptxjbDi9nS28Pl/Sem-t%C3%ADtulo?m=auto&t=iO06g24n6XrunfJE-1)
- [Documentação do projeto](https://docs.google.com/document/d/1jCi9rMox3jwgbEhCucdANcMpP-Yt-eaw9MAjgh7Onkw/edit?usp=sharing)

---

<div align="center">

Desenvolvido com dedicação pela equipe Domus · UNIFESO · 2026

</div>
