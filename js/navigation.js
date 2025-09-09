/**
 * Módulo de Navegação
 * Gerencia a navegação entre páginas da Single Page Application
 */

class NavigationManager {
    constructor() {
        this.currentPage = null;
        this.pages = new Map();
        this.isInitialized = false;
        this.init();
    }

    /**
     * Inicializa o gerenciador de navegação
     */
    init() {
        debugLog('Inicializando gerenciador de navegação');
        
        // Aguardar o DOM estar pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupNavigation());
        } else {
            this.setupNavigation();
        }
    }

    /**
     * Configura a navegação da aplicação
     */
    setupNavigation() {
        // Registrar todas as páginas disponíveis
        this.registerPages();
        
        // Configurar event listeners
        this.setupEventListeners();
        
        // Configurar tabs
        this.setupTabs();
        
        // Navegar para página inicial
        this.handleInitialNavigation();
        
        this.isInitialized = true;
        debugLog('Navegação configurada');
    }

    /**
     * Registra todas as páginas da aplicação
     */
    registerPages() {
        // Registrar páginas principais
        this.pages.set('login', {
            element: document.getElementById('loginPage'),
            requiresAuth: false,
            title: 'Login - ABITUS'
        });
        
        this.pages.set('dashboard', {
            element: document.getElementById('dashboardPage'),
            requiresAuth: true,
            title: 'Dashboard - ABITUS'
        });
        
        this.pages.set('ocorrencias', {
            element: document.getElementById('ocorrenciasPage'),
            requiresAuth: true,
            title: 'Ocorrências - ABITUS'
        });
        
        this.pages.set('pessoas', {
            element: document.getElementById('pessoasPage'),
            requiresAuth: true,
            title: 'Pessoas - ABITUS'
        });
        
        debugLog('Páginas registradas', Array.from(this.pages.keys()));
    }

    /**
     * Configura os event listeners de navegação
     */
    setupEventListeners() {
        // Links de navegação principal
        const navLinks = document.querySelectorAll('[data-page]');
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = e.currentTarget.getAttribute('data-page');
                this.navigateTo(page);
            });
        });
        
        // Navegação via hash da URL
        window.addEventListener('hashchange', () => {
            this.handleHashChange();
        });
        
        // Navegação via botão voltar do navegador
        window.addEventListener('popstate', () => {
            this.handleHashChange();
        });
    }

    /**
     * Configura o sistema de tabs
     */
    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const tabId = e.currentTarget.getAttribute('data-tab');
                this.switchTab(e.currentTarget, tabId);
            });
        });
    }

    /**
     * Manipula a navegação inicial da aplicação
     */
    handleInitialNavigation() {
        const hash = window.location.hash.substring(1); // Remove o #
        
        if (hash && this.pages.has(hash)) {
            this.navigateTo(hash);
        } else {
            // Navegar para página padrão baseada no status de autenticação
            if (window.authManager && window.authManager.isAuthenticated()) {
                this.navigateTo('dashboard');
            } else {
                this.navigateTo('login');
            }
        }
    }

    /**
     * Manipula mudanças no hash da URL
     */
    handleHashChange() {
        const hash = window.location.hash.substring(1);
        
        if (hash && this.pages.has(hash)) {
            this.showPage(hash);
        }
    }

    /**
     * Navega para uma página específica
     * @param {string} pageName - Nome da página
     * @param {Object} options - Opções de navegação
     */
    navigateTo(pageName, options = {}) {
        debugLog(`Navegando para: ${pageName}`);
        
        if (!this.pages.has(pageName)) {
            errorLog(`Página não encontrada: ${pageName}`);
            return false;
        }
        
        const page = this.pages.get(pageName);
        
        // Verificar autenticação se necessário
        if (page.requiresAuth && window.authManager && !window.authManager.isAuthenticated()) {
            debugLog('Página requer autenticação, redirecionando para login');
            this.navigateTo('login');
            return false;
        }
        
        // Atualizar URL se não for navegação silenciosa
        if (!options.silent) {
            window.location.hash = pageName;
        }
        
        // Mostrar a página
        this.showPage(pageName);
        
        return true;
    }

    /**
     * Mostra uma página específica
     * @param {string} pageName - Nome da página
     */
    showPage(pageName) {
        const page = this.pages.get(pageName);
        
        if (!page || !page.element) {
            errorLog(`Elemento da página não encontrado: ${pageName}`);
            return;
        }
        
        // Ocultar página atual
        if (this.currentPage) {
            const currentPageData = this.pages.get(this.currentPage);
            if (currentPageData && currentPageData.element) {
                currentPageData.element.classList.remove('active');
            }
        }
        
        // Mostrar nova página
        page.element.classList.add('active');
        this.currentPage = pageName;
        
        // Atualizar título da página
        document.title = page.title || APP_CONFIG.APP_NAME;
        
        // Atualizar navegação ativa
        this.updateActiveNavigation(pageName);
        
        // Executar callback de página se existir
        this.executePageCallback(pageName);
        
        debugLog(`Página ativa: ${pageName}`);
    }

    /**
     * Atualiza a navegação ativa
     * @param {string} pageName - Nome da página ativa
     */
    updateActiveNavigation(pageName) {
        // Remover classe active de todos os links
        const navLinks = document.querySelectorAll('[data-page]');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Adicionar classe active ao link da página atual
        const activeLink = document.querySelector(`[data-page="${pageName}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    /**
     * Executa callback específico da página
     * @param {string} pageName - Nome da página
     */
    executePageCallback(pageName) {
        switch (pageName) {
            case 'dashboard':
                this.onDashboardLoad();
                break;
            case 'ocorrencias':
                this.onOcorrenciasLoad();
                break;
            case 'pessoas':
                this.onPessoasLoad();
                break;
            case 'login':
                this.onLoginLoad();
                break;
        }
    }

    /**
     * Callback executado ao carregar o dashboard
     */
    onDashboardLoad() {
        debugLog('Dashboard carregado');
        // Implementar lógica específica do dashboard se necessário
    }

    /**
     * Callback executado ao carregar a página de ocorrências
     */
    onOcorrenciasLoad() {
        debugLog('Página de ocorrências carregada');
        
        // Carregar dados iniciais se o módulo de ocorrências estiver disponível
        if (window.ocorrenciasManager) {
            window.ocorrenciasManager.loadInitialData();
        }
    }

    /**
     * Callback executado ao carregar a página de pessoas
     */
    onPessoasLoad() {
        debugLog('Página de pessoas carregada');
        
        // Carregar dados iniciais se o módulo de pessoas estiver disponível
        if (window.pessoasManager) {
            window.pessoasManager.loadInitialData();
        }
    }

    /**
     * Callback executado ao carregar a página de login
     */
    onLoginLoad() {
        debugLog('Página de login carregada');
        
        // Focar no campo de usuário
        const usernameField = document.getElementById('username');
        if (usernameField) {
            setTimeout(() => usernameField.focus(), 100);
        }
    }

    /**
     * Troca de tab dentro de uma página
     * @param {Element} tabButton - Botão da tab clicada
     * @param {string} tabId - ID da tab
     */
    switchTab(tabButton, tabId) {
        // Encontrar o container de tabs
        const tabContainer = tabButton.closest('.content-tabs');
        if (!tabContainer) return;
        
        // Remover classe active de todos os botões de tab
        const tabButtons = tabContainer.querySelectorAll('.tab-btn');
        tabButtons.forEach(btn => btn.classList.remove('active'));
        
        // Adicionar classe active ao botão clicado
        tabButton.classList.add('active');
        
        // Ocultar todos os painéis de tab
        const tabPanes = tabContainer.querySelectorAll('.tab-pane');
        tabPanes.forEach(pane => pane.classList.remove('active'));
        
        // Mostrar o painel da tab ativa
        const activePane = tabContainer.querySelector(`#${tabId}`);
        if (activePane) {
            activePane.classList.add('active');
        }
        
        debugLog(`Tab ativa: ${tabId}`);
    }

    /**
     * Obtém a página atual
     * @returns {string|null} - Nome da página atual
     */
    getCurrentPage() {
        return this.currentPage;
    }

    /**
     * Verifica se uma página existe
     * @param {string} pageName - Nome da página
     * @returns {boolean} - True se a página existe
     */
    pageExists(pageName) {
        return this.pages.has(pageName);
    }

    /**
     * Volta para a página anterior
     */
    goBack() {
        window.history.back();
    }

    /**
     * Recarrega a página atual
     */
    reload() {
        if (this.currentPage) {
            this.showPage(this.currentPage);
        }
    }
}

// Criar instância global do gerenciador de navegação
window.navigationManager = new NavigationManager();

debugLog('Gerenciador de navegação inicializado');