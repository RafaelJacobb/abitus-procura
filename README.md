# 👮 ABITUS Procura - Gerenciador de Ocorrências

O **ABITUS Procura** é uma Single Page Application (SPA) desenvolvida em JavaScript vanilla para o gerenciamento de ocorrências policiais e informações de pessoas. O sistema foi projetado para ser uma ferramenta moderna, responsiva e intuitiva, integrando-se com a API Abitus e incluindo um sistema de fallback com dados simulados para garantir o funcionamento contínuo.

---

## 🎯 Visão Geral do Projeto

O objetivo central do ABITUS Procura é fornecer uma interface fluida e completa para a gestão de informações de segurança. O projeto foca em:

-   **Interface Moderna:** Uma UI responsiva e intuitiva, construída com HTML5, CSS3 e JavaScript puro.
-   **Gerenciamento Completo:** Funcionalidades de CRUD (Criar, Ler, Atualizar, Deletar) para ocorrências e registros de pessoas desaparecidas.
-   **Autenticação Segura:** Sistema robusto de autenticação baseado em JSON Web Tokens (JWT).
-   **Funcionamento Offline:** Um sistema de fallback automático com dados simulados (`mock data`) permite o uso e desenvolvimento mesmo sem conexão com a API.

---

## ✨ Funcionalidades Principais

-   🔐 **Sistema de Autenticação Completo:**
    -   Login com validação de credenciais.
    -   Gerenciamento de sessão com tokens JWT e refresh automático.
    -   Logout seguro e persistência de sessão.

-   📋 **Módulo de Ocorrências:**
    -   **Delegacia Digital:** Formulário completo para registro de novas ocorrências com validação em tempo real e verificação de duplicidade.
    -   **Gestão de Desaparecidos:** Cadastro, listagem interativa, busca avançada e atualização de status (Ativo, Encontrado, Arquivado).
    -   **Consulta de Motivos:** Carregamento otimizado de motivos de ocorrência a partir da API.

-   🎨 **Interface e UX:**
    -   Design responsivo (mobile-first).
    -   Sistema de notificações animado para feedback ao usuário.
    -   Componentes interativos como cards, modais e badges de status.

-   🔄 **Sistema de Fallback Inteligente:**
    -   Alterna automaticamente para dados simulados quando a API está offline.
    -   Permite o desenvolvimento e teste de todas as funcionalidades sem depender da API.

---

## 🛠️ Tecnologias e Padrões Utilizados

Este projeto foi construído utilizando tecnologias web modernas e padrões de design consolidados para garantir um código limpo e escalável.

-   **Frontend:** HTML5, CSS3, JavaScript (ES6+)
-   **Estilização:** CSS Grid, Flexbox e Animações CSS (sem frameworks)
-   **Padrões de Design:**
    -   Single Page Application (SPA)
    -   Module Pattern
    -   Observer Pattern
    -   Factory Pattern
-   **API:** Integração com API RESTful (com fallback)
-   **Autenticação:** JSON Web Tokens (JWT)

---

## 🚀 Como Executar o Projeto

Para rodar o projeto localmente, siga os passos abaixo.

### Pré-requisitos
-   Navegador moderno (Chrome, Firefox, etc.)
-   Um servidor web local (opcional, mas recomendado para evitar problemas com CORS)

### Instalação

1.  **Clone o repositório:**
    ```bash
    git clone [URL-DO-SEU-REPOSITORIO]
    cd abitus-procura # ou o nome da pasta do projeto
    ```

2.  **Inicie um servidor local (exemplo com Python 3):**
    ```bash
    python -m http.server 8000
    ```
    *Alternativas: `npx live-server` (Node.js) ou `php -S localhost:8000` (PHP).*

3.  **Acesse a aplicação:**
    -   Abra seu navegador e acesse `http://localhost:8000`.

### Configuração
As configurações da API podem ser ajustadas no arquivo `js/config.js`:

```javascript
const CONFIG = {
    API_BASE_URL: '[https://sua-api.com](https://sua-api.com)',
    USE_MOCK_DATA: false // Altere para 'true' para usar dados simulados
};
```

### Credenciais de Teste
-   **Usuário:** `admin`
-   **Senha:** `123456`

---
## 👨‍💻 Autor

Desenvolvido por **Rafael Jacob de Melo**.
