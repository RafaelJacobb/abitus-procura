# 📋 Documentação do ABITUS Procura

## 📖 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura do Sistema](#arquitetura-do-sistema)
3. [Funcionalidades Implementadas](#funcionalidades-implementadas)
4. [Estrutura de Arquivos](#estrutura-de-arquivos)
5. [Guia de Instalação](#guia-de-instalação)
6. [Guia de Uso](#guia-de-uso)
7. [API e Integração](#api-e-integração)
8. [Próximos Passos](#próximos-passos)

---

## 🎯 Visão Geral

O **ABITUS Procura** é uma Single Page Application (SPA) desenvolvida em JavaScript vanilla para gerenciamento de ocorrências policiais e informações de pessoas. O sistema integra com a API Abitus e possui sistema de fallback com dados simulados para funcionamento offline.

### 🏆 Objetivos do Projeto

- Criar interface moderna e responsiva para gestão de ocorrências
- Implementar sistema robusto de autenticação
- Fornecer funcionalidades completas de CRUD para ocorrências e pessoas
- Garantir experiência de usuário fluida e intuitiva
- Manter código limpo e arquitetura escalável

---

## 🏗️ Arquitetura do Sistema

### 📐 Padrões de Design Utilizados

- **Single Page Application (SPA)**: Navegação sem recarregamento de página
- **Module Pattern**: Organização do código em módulos independentes
- **Observer Pattern**: Comunicação entre componentes
- **Factory Pattern**: Criação dinâmica de elementos DOM
- **Singleton Pattern**: Gerenciamento de estado global

### 🔧 Tecnologias

- **Frontend**: HTML5, CSS3, JavaScript ES6+
- **Estilização**: CSS Grid, Flexbox, Animações CSS
- **API**: RESTful com fallback para dados simulados
- **Autenticação**: JWT (JSON Web Tokens)
- **Responsividade**: Mobile-first design

### 📊 Fluxo de Dados

```
Usuário → Interface → Gerenciador de Módulo → API/Mock Data → Resposta → Interface
```

---

## ✅ Funcionalidades Implementadas

### 🔐 Sistema de Autenticação

**Status**: ✅ Concluído

**Funcionalidades**:
- Login com usuário e senha
- Validação de credenciais
- Gerenciamento de tokens JWT
- Refresh automático de tokens
- Logout seguro
- Persistência de sessão

**Arquivos Relacionados**:
- `js/auth.js` - Lógica de autenticação
- `js/api.js` - Endpoints de autenticação

### 📋 Módulo de Ocorrências

**Status**: ✅ Concluído

#### 🚔 Delegacia Digital

**Funcionalidades**:
- ✅ Formulário completo para nova ocorrência
- ✅ Validação de dados em tempo real
- ✅ Sistema de verificação de duplicidade
- ✅ Algoritmo de similaridade para detectar ocorrências similares
- ✅ Interface com cards de ação intuitivos

**Campos do Formulário**:
- Dados pessoais (nome, CPF, telefone, email)
- Endereço completo
- Tipo de ocorrência
- Descrição detalhada
- Data e hora do fato

#### 👤 Informações de Desaparecido

**Funcionalidades**:
- ✅ Registro completo de desaparecido
- ✅ Lista interativa com filtros
- ✅ Sistema de busca avançada
- ✅ Cards visuais com status coloridos
- ✅ Ações de visualizar, editar e atualizar status

**Status Disponíveis**:
- 🔴 **Ativo**: Pessoa ainda desaparecida
- 🟢 **Encontrado**: Pessoa localizada
- ⚫ **Arquivado**: Caso arquivado

**Campos do Registro**:
- Dados pessoais completos
- Características físicas
- Circunstâncias do desaparecimento
- Local e data do desaparecimento
- Contato do comunicante

#### 📝 Motivos de Ocorrência

**Funcionalidades**:
- ✅ Carregamento automático da API
- ✅ Sistema de cache para otimização
- ✅ Recarregamento manual
- ✅ Exibição organizada em lista

### 🎨 Interface e Experiência do Usuário

**Status**: ✅ Concluído

**Características**:
- ✅ Design responsivo (mobile, tablet, desktop)
- ✅ Sistema de notificações com animações
- ✅ Cards interativos com hover effects
- ✅ Formulários bem estruturados
- ✅ Loading states e feedback visual
- ✅ Navegação por abas intuitiva

**Componentes Visuais**:
- Header com navegação principal
- Dashboard com cards de acesso rápido
- Formulários modais e inline
- Sistema de notificações toast
- Badges de status coloridos
- Botões com estados visuais

### 🔄 Sistema de Fallback

**Status**: ✅ Concluído

**Funcionalidades**:
- ✅ Dados simulados para desenvolvimento
- ✅ Fallback automático quando API offline
- ✅ Simulação realista de operações CRUD
- ✅ Dados de exemplo para todas as funcionalidades

---

## 📁 Estrutura de Arquivos

```
projeto_prat/
├── 📄 index.html                 # Página principal da SPA
├── 📁 js/
│   ├── 🔧 app.js                 # Inicialização da aplicação
│   ├── 🔐 auth.js                # Sistema de autenticação
│   ├── 🌐 api.js                 # Comunicação com API
│   ├── ⚙️ config.js              # Configurações globais
│   ├── 🧭 navigation.js          # Gerenciamento de navegação
│   ├── 📋 ocorrencias.js         # Módulo de ocorrências
│   ├── 👥 pessoas.js             # Módulo de pessoas (em desenvolvimento)
│   └── 🎭 mock-data.js           # Dados simulados
├── 📁 styles/
│   └── 🎨 main.css               # Estilos principais
├── 📄 API_DOCUMENTATION.md       # Documentação da API
└── 📄 DOCUMENTACAO_PROJETO.md    # Esta documentação
```

### 📋 Descrição dos Arquivos Principais

#### `index.html`
- Estrutura HTML da SPA
- Seções para login, dashboard e módulos
- Importação de scripts e estilos
- Meta tags para responsividade

#### `js/app.js`
- Inicialização da aplicação
- Configuração de temas
- Gerenciamento de estado global
- Event listeners principais

#### `js/auth.js`
- Classe `AuthManager`
- Métodos de login/logout
- Gerenciamento de tokens
- Validação de sessão

#### `js/api.js`
- Classe `ApiService`
- Endpoints da API Abitus
- Tratamento de erros HTTP
- Sistema de retry automático

#### `js/ocorrencias.js`
- Classe `OcorrenciasManager`
- Gerenciamento completo do módulo
- Formulários dinâmicos
- Integração com API

#### `styles/main.css`
- Estilos responsivos
- Componentes reutilizáveis
- Animações e transições
- Sistema de cores e tipografia

---

## 🚀 Guia de Instalação

### 📋 Pré-requisitos

- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor HTTP local (opcional para desenvolvimento)
- Conexão com internet (para API real)

### 🔧 Instalação

1. **Clone ou baixe o projeto**
   ```bash
   git clone [url-do-repositorio]
   cd projeto_prat
   ```

2. **Inicie um servidor local** (opcional)
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (com live-server)
   npx live-server
   
   # PHP
   php -S localhost:8000
   ```

3. **Acesse a aplicação**
   - Abra `http://localhost:8000` no navegador
   - Ou abra diretamente o arquivo `index.html`

### ⚙️ Configuração

1. **Configure a API** em `js/config.js`:
   ```javascript
   const CONFIG = {
       API_BASE_URL: 'https://sua-api.com',
       USE_MOCK_DATA: false // true para dados simulados
   };
   ```

2. **Credenciais de teste**:
   - Usuário: `admin`
   - Senha: `123456`

---

## 📖 Guia de Uso

### 🔐 Login

1. Acesse a página principal
2. Insira as credenciais:
   - **Usuário**: `admin`
   - **Senha**: `123456`
3. Clique em "Entrar"
4. Aguarde o redirecionamento para o dashboard

### 📊 Dashboard

O dashboard apresenta dois cards principais:
- **Ocorrências**: Acesso ao módulo de ocorrências
- **Pessoas**: Acesso ao módulo de pessoas (em desenvolvimento)

### 📋 Módulo de Ocorrências

#### 🚔 Delegacia Digital

1. **Nova Ocorrência**:
   - Clique em "Nova Ocorrência"
   - Preencha todos os campos obrigatórios
   - Clique em "Registrar Ocorrência"
   - Aguarde confirmação de sucesso

2. **Verificar Duplicidade**:
   - Clique em "Verificar Duplicidade"
   - Insira os dados para busca
   - Clique em "Verificar"
   - Analise os resultados apresentados

#### 👤 Desaparecidos

1. **Registrar Desaparecido**:
   - Clique em "Registrar Desaparecido"
   - Preencha dados pessoais e circunstâncias
   - Clique em "Registrar"

2. **Lista de Desaparecidos**:
   - Clique em "Lista de Desaparecidos"
   - Use filtros para refinar busca
   - Clique em ações nos cards para mais opções

#### 📝 Motivos

- Visualize a lista de motivos carregados da API
- Use o botão "Recarregar" para atualizar

### 🔔 Sistema de Notificações

- **Sucesso**: Notificações verdes para ações bem-sucedidas
- **Erro**: Notificações vermelhas para erros
- **Info**: Notificações azuis para informações
- **Auto-dismiss**: Notificações desaparecem automaticamente
- **Fechar manual**: Clique no "×" para fechar

---

## 🌐 API e Integração

### 🔗 Endpoints Implementados

#### Autenticação
- `POST /auth/login` - Login do usuário
- `POST /auth/refresh` - Renovação de token

#### Ocorrências
- `POST /ocorrencia-resource/delegacia-digital` - Nova ocorrência
- `GET /ocorrencia-resource/motivos` - Lista de motivos
- `GET /ocorrencia-resource/delegacias` - Lista de delegacias

#### Pessoas
- `GET /pessoa-resource/buscar` - Busca de pessoas
- `GET /pessoa-resource/informacoes-desaparecido/{id}` - Dados do desaparecido

### 🎭 Sistema de Mock Data

Quando a API não está disponível, o sistema utiliza dados simulados:

- **Motivos**: 15+ tipos de ocorrência
- **Delegacias**: 10+ delegacias da região
- **Pessoas**: 50+ registros de exemplo
- **Desaparecidos**: 20+ casos simulados

### 🔄 Tratamento de Erros

- **Timeout**: Retry automático após 5 segundos
- **Erro 500**: Fallback para dados simulados
- **Erro 401**: Redirecionamento para login
- **Erro de rede**: Notificação e modo offline

---

## 🚀 Próximos Passos

### 📅 Roadmap de Desenvolvimento

#### 🔄 Em Desenvolvimento
- [ ] Módulo de Pessoas completo
- [ ] Sistema de filtros avançados
- [ ] Dashboard de estatísticas

#### 📋 Backlog
- [ ] Tema escuro/claro
- [ ] PWA (Progressive Web App)
- [ ] Relatórios em PDF
- [ ] Integração com APIs externas (CEP, IBGE)
- [ ] Sistema de logs avançado
- [ ] Testes automatizados
- [ ] Documentação de API completa

### 🎯 Melhorias Planejadas

#### 🎨 Interface
- Loading skeletons
- Micro-interações
- Breadcrumbs de navegação
- Tooltips informativos

#### ⚡ Performance
- Virtual scrolling
- Lazy loading de módulos
- Service Workers
- Compressão de assets

#### 🔒 Segurança
- Sanitização XSS
- Validação CSRF
- Rate limiting
- Criptografia local

---

## 📞 Suporte e Contribuição

### 🐛 Reportar Bugs

1. Descreva o problema detalhadamente
2. Inclua passos para reproduzir
3. Informe navegador e versão
4. Anexe screenshots se necessário

### 💡 Sugestões de Melhoria

- Abra uma issue descrevendo a funcionalidade
- Explique o caso de uso
- Proponha uma solução se possível

### 🤝 Contribuindo

1. Fork do repositório
2. Crie uma branch para sua feature
3. Implemente seguindo os padrões do projeto
4. Teste thoroughly
5. Submeta um Pull Request

---

## 📊 Métricas do Projeto

### 📈 Estatísticas de Código

- **Linhas de código**: ~2.500+
- **Arquivos JavaScript**: 7
- **Arquivos CSS**: 1
- **Componentes**: 15+
- **Funcionalidades**: 20+

### ✅ Cobertura de Funcionalidades

- **Autenticação**: 100% ✅
- **Ocorrências**: 100% ✅
- **Interface**: 95% ✅
- **Pessoas**: 20% 🔄
- **Relatórios**: 0% ⏳

---

## 📝 Changelog

### Versão 1.0.0 (Atual)

#### ✅ Adicionado
- Sistema completo de autenticação
- Módulo de ocorrências funcional
- Interface responsiva
- Sistema de notificações
- Dados simulados para desenvolvimento
- Documentação completa

#### 🔧 Melhorado
- Performance de carregamento
- Experiência do usuário
- Tratamento de erros
- Responsividade mobile

#### 🐛 Corrigido
- Validação de formulários
- Navegação entre abas
- Persistência de dados
- Compatibilidade entre navegadores

---

## 📚 Referências e Recursos

### 📖 Documentação Técnica
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript ES6+ Features](https://es6-features.org/)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Flexbox Guide](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)

### 🎨 Design e UX
- [Material Design](https://material.io/design)
- [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
- [Web Content Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

### 🔧 Ferramentas Utilizadas
- [Visual Studio Code](https://code.visualstudio.com/)
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools)
- [Postman](https://www.postman.com/) (para testes de API)

---

**📅 Última atualização**: Setembro 2025  
**👨‍💻 Desenvolvido por**: Rafael Jacob de Melo  

---