# Domus

> **O seu condominio na palma da sua mão**

O Domus é uma aplicação web para facilitar a gestão e a comunicação em condomínios. Em um só lugar, síndicos e moradores podem acompanhar avisos, consultar e organizar reservas de áreas comuns e registrar chamados.

O projeto foi desenvolvido como parte do curso de Análise e Desenvolvimento de Sistemas (ADS) da Unifeso, em 2026.

## Funcionalidades

- **Painel inicial:** resumo dos avisos, reservas e chamados do condomínio.
- **Avisos:** publicação e consulta de comunicados, com comentários e respostas.
- **Reservas:** calendário de áreas comuns, consulta da agenda e criação, edição ou cancelamento de reservas.
- **Chamados:** abertura de solicitações, consulta e acompanhamento por status.
- **Gestão do condomínio:** gerenciamento de áreas comuns, moradores e funcionários.
- **Conta e acesso:** cadastro inicial do síndico, primeiro acesso de moradores cadastrados e login por CPF e senha.
- **Interface responsiva:** páginas adaptadas para diferentes tamanhos de tela.

## Tecnologias

- **React 19** para a interface.
- **Vite 8** para desenvolvimento local e geração do build.
- **React Router 7** para navegação e rotas protegidas.
- **JavaScript (ES modules)** e **CSS Modules** para componentes e estilos.
- **Phosphor Icons** para ícones.
- **React Toastify** para notificações.
- **ScrollReveal** para animações na página inicial.
- **LocalStorage** do navegador para persistir os dados e a sessão nesta versão.

## Como executar

### Pré-requisitos

- Node.js e npm instalados.

### Instalação e inicialização

Na pasta do projeto, execute:

```bash
npm install
npm run dev
```

O Vite exibirá no terminal o endereço local da aplicação. Abra esse endereço no navegador (normalmente `http://localhost:5173`).

### Acessar o sistema

1. Abra a aplicação no navegador. A página inicial apresenta o Domus; use a opção de login para acessar o sistema.
2. Na primeira execução, cadastre o administrador/síndico pela opção **Cadastrar administrador** na tela de login.
3. Depois de entrar, cadastre moradores em **Configurações > Moradores**.
4. Os moradores cadastrados podem concluir o primeiro acesso usando o CPF cadastrado e definir uma senha pela opção **Primeiro acesso**.
5. Após concluir o primeiro acesso, use CPF e senha para entrar.

As páginas internas exigem autenticação. A tela de cadastro inicial do administrador só fica disponível enquanto não houver uma conta configurada.

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento do Vite. |
| `npm run build` | Gera a versão de produção em `dist/`. |
| `npm run preview` | Serve localmente o build de produção para conferência. |
| `npm run lint` | Executa o Oxlint no projeto. |

Para validar o projeto localmente:

```bash
npm run lint
npm run build
```

## Armazenamento de dados

Nesta versão, os dados do sistema são mantidos no `LocalStorage` do navegador. Isso significa que ficam associados ao navegador e ao dispositivo utilizados; não há sincronização entre dispositivos nem serviço de backend configurado neste projeto. Limpar os dados do navegador pode apagar os cadastros, avisos, reservas e chamados armazenados.

## Links do projeto

**Equipe no Figma:**  
https://www.figma.com/team_invite/redeem/mQhKWlBjYvv9cELCJaPzS6?t=sLpujcU9LnoyxK9V-21

**Projeto no Figma:**  
https://www.figma.com/design/Dfzm3rlBptxjbDi9nS28Pl/Sem-t%C3%ADtulo?m=auto&t=iO06g24n6XrunfJE-1

**Documentação do projeto:**  
https://docs.google.com/document/d/1jCi9rMox3jwgbEhCucdANcMpP-Yt-eaw9MAjgh7Onkw/edit?usp=sharing
