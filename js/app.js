/**
 * Aplicação Principal - ABITUS Procura
 * Gerencia a inicialização e coordenação de todos os módulos
 */

class App {
    constructor() {
        this.isInitialized = false;
        this.currentUser = null;
        this.modules = {};
        this.init();
    }

    /**
     * Inicializa a aplicação
     */
    async init() {
        debugLog('Inicializando aplicação ABITUS Procura');
        
        try {
            // Aguardar o DOM estar pronto
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.startApp());
            } else {
                await this.startApp();
            }
            
        } catch (error) {
            errorLog('Erro na inicialização da aplicação', error);
            this.showCriticalError('Erro ao inicializar a aplicação. Recarregue a página.');
        }
    }

    /**
     * Inicia a aplicação após o DOM estar pronto
     */
    async startApp() {
        try {
            debugLog('Iniciando aplicação...');
            
            // 1. Verificar dependências
            this.checkDependencies();
            
            // 2. Inicializar serviços base
            await this.initializeServices();
            
            // 3. Configurar interface
            this.setupUI();
            
            // 4. Verificar autenticação
            await this.checkAuthentication();
            
            // 5. Configurar roteamento
            this.setupRouting();
            
            // 6. Marcar como inicializada
            this.isInitialized = true;
            
            debugLog('Aplicação inicializada com sucesso');
            
        } catch (error) {
            errorLog('Erro ao iniciar aplicação', error);
            this.showCriticalError('Erro ao iniciar a aplicação.');
        }
    }

    /**
     * Verifica se todas as dependências estão disponíveis
     */
    checkDependencies() {
        const requiredGlobals = [
            'APP_CONFIG',
            'apiService',
            'authManager',
            'navigationManager',
            'ocorrenciasManager',
            'pessoasManager'
        ];
        
        const missing = requiredGlobals.filter(dep => !window[dep]);
        
        if (missing.length > 0) {
            throw new Error(`Dependências não encontradas: ${missing.join(', ')}`);
        }
        
        debugLog('Todas as dependências verificadas');
    }

    /**
     * Inicializa os serviços base
     */
    async initializeServices() {
        debugLog('Inicializando serviços...');
        
        // Registrar módulos
        this.modules = {
            auth: window.authManager,
            navigation: window.navigationManager,
            ocorrencias: window.ocorrenciasManager,
            pessoas: window.pessoasManager
        };
        
        // Configurar API service
        if (window.apiService && !window.apiService.isInitialized) {
            await window.apiService.init();
        }
        
        debugLog('Serviços inicializados');
    }

    /**
     * Configura a interface do usuário
     */
    setupUI() {
        debugLog('Configurando interface...');
        
        // Configurar elementos globais
        this.setupGlobalElements();
        
        // Configurar event listeners globais
        this.setupGlobalEventListeners();
        
        // Configurar tema
        this.setupTheme();
        
        debugLog('Interface configurada');
    }

    /**
     * Configura elementos globais da interface
     */
    setupGlobalElements() {
        // Configurar loading overlay
        this.createLoadingOverlay();
        
        // Configurar container de notificações
        this.createNotificationContainer();
        
        // Configurar informações da aplicação
        this.updateAppInfo();
    }

    /**
     * Cria overlay de loading global
     */
    createLoadingOverlay() {
        if (document.getElementById('globalLoadingOverlay')) return;
        
        const overlay = document.createElement('div');
        overlay.id = 'globalLoadingOverlay';
        overlay.className = 'loading-overlay';
        overlay.style.display = 'none';
        overlay.innerHTML = `
            <div class="loading-content">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                </div>
                <p class="loading-text">Carregando...</p>
            </div>
        `;
        
        document.body.appendChild(overlay);
    }

    /**
     * Cria container de notificações
     */
    createNotificationContainer() {
        if (document.getElementById('notificationContainer')) return;
        
        const container = document.createElement('div');
        container.id = 'notificationContainer';
        container.className = 'notification-container';
        
        document.body.appendChild(container);
    }

    /**
     * Atualiza informações da aplicação
     */
    updateAppInfo() {
        // Atualizar título da página
        document.title = `${APP_CONFIG.APP_NAME} v${APP_CONFIG.VERSION}`;
        
        // Atualizar elementos com informações da app
        const appNameElements = document.querySelectorAll('[data-app-name]');
        appNameElements.forEach(el => {
            el.textContent = APP_CONFIG.APP_NAME;
        });
        
        const appVersionElements = document.querySelectorAll('[data-app-version]');
        appVersionElements.forEach(el => {
            el.textContent = APP_CONFIG.VERSION;
        });
    }

    /**
     * Configura event listeners globais
     */
    setupGlobalEventListeners() {
        // Listener para erros não capturados
        window.addEventListener('error', (event) => {
            errorLog('Erro não capturado', event.error);
            this.showNotification('Ocorreu um erro inesperado.', 'error');
        });
        
        // Listener para promises rejeitadas
        window.addEventListener('unhandledrejection', (event) => {
            errorLog('Promise rejeitada não capturada', event.reason);
            this.showNotification('Erro de conexão ou processamento.', 'error');
        });
        
        // Listener para mudanças de conectividade
        window.addEventListener('online', () => {
            this.showNotification('Conexão restaurada.', 'success');
        });
        
        window.addEventListener('offline', () => {
            this.showNotification('Conexão perdida. Algumas funcionalidades podem não funcionar.', 'warning');
        });
        
        // Listener para teclas de atalho
        document.addEventListener('keydown', (event) => {
            this.handleGlobalKeyboard(event);
        });
    }

    /**
     * Configura o tema da aplicação
     */
    setupTheme() {
        // Aplicar tema salvo ou padrão
        const savedTheme = localStorage.getItem('abitus_theme') || 'light';
        this.setTheme(savedTheme);
    }

    /**
     * Define o tema da aplicação
     * @param {string} theme - Nome do tema ('light' ou 'dark')
     */
    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('abitus_theme', theme);
        
        debugLog(`Tema definido: ${theme}`);
    }

    /**
     * Verifica o estado de autenticação
     */
    async checkAuthentication() {
        debugLog('Verificando autenticação...');
        
        try {
            const isAuthenticated = await this.modules.auth.checkAuthStatus();
            
            if (isAuthenticated) {
                this.currentUser = this.modules.auth.getCurrentUser();
                debugLog('Usuário autenticado', this.currentUser);
            } else {
                debugLog('Usuário não autenticado');
            }
            
        } catch (error) {
            errorLog('Erro ao verificar autenticação', error);
        }
    }

    /**
     * Configura o sistema de roteamento
     */
    setupRouting() {
        debugLog('Configurando roteamento...');
        
        // Configurar navegação inicial
        const currentHash = window.location.hash.slice(1) || 'login';
        this.modules.navigation.navigateTo(currentHash);
        
        // Listener para mudanças de hash
        window.addEventListener('hashchange', () => {
            const newPage = window.location.hash.slice(1) || 'login';
            this.modules.navigation.navigateTo(newPage);
        });
        
        debugLog('Roteamento configurado');
    }

    /**
     * Manipula teclas de atalho globais
     * @param {KeyboardEvent} event - Evento de teclado
     */
    handleGlobalKeyboard(event) {
        // Ctrl/Cmd + K para busca rápida
        if ((event.ctrlKey || event.metaKey) && event.key === 'k') {
            event.preventDefault();
            this.openQuickSearch();
        }
        
        // ESC para fechar modais
        if (event.key === 'Escape') {
            this.closeModals();
        }
    }

    /**
     * Abre busca rápida
     */
    openQuickSearch() {
        // Implementar busca rápida se necessário
        debugLog('Busca rápida solicitada');
    }

    /**
     * Fecha modais abertos
     */
    closeModals() {
        const modals = document.querySelectorAll('.modal.active, .overlay.active');
        modals.forEach(modal => {
            modal.classList.remove('active');
        });
    }

    /**
     * Mostra loading global
     * @param {boolean} show - Se deve mostrar o loading
     * @param {string} text - Texto do loading
     */
    showGlobalLoading(show, text = 'Carregando...') {
        const overlay = document.getElementById('globalLoadingOverlay');
        if (!overlay) return;
        
        if (show) {
            const textElement = overlay.querySelector('.loading-text');
            if (textElement) {
                textElement.textContent = text;
            }
            overlay.style.display = 'flex';
        } else {
            overlay.style.display = 'none';
        }
    }

    /**
     * Mostra notificação
     * @param {string} message - Mensagem da notificação
     * @param {string} type - Tipo da notificação ('success', 'error', 'warning', 'info')
     * @param {number} duration - Duração em ms (0 = permanente)
     */
    showNotification(message, type = 'info', duration = 5000) {
        const container = document.getElementById('notificationContainer');
        if (!container) return;
        
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = this.getNotificationIcon(type);
        
        notification.innerHTML = `
            <div class="notification-content">
                <i class="${icon}"></i>
                <span class="notification-message">${message}</span>
                <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        container.appendChild(notification);
        
        // Auto remover após duração especificada
        if (duration > 0) {
            setTimeout(() => {
                if (notification.parentElement) {
                    notification.remove();
                }
            }, duration);
        }
        
        debugLog(`Notificação ${type}: ${message}`);
    }

    /**
     * Retorna o ícone para o tipo de notificação
     * @param {string} type - Tipo da notificação
     * @returns {string} - Classe do ícone
     */
    getNotificationIcon(type) {
        const icons = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };
        
        return icons[type] || icons.info;
    }

    /**
     * Mostra erro crítico
     * @param {string} message - Mensagem de erro
     */
    showCriticalError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'critical-error';
        errorDiv.innerHTML = `
            <div class="critical-error-content">
                <i class="fas fa-exclamation-triangle"></i>
                <h2>Erro Crítico</h2>
                <p>${message}</p>
                <button onclick="window.location.reload()" class="btn-primary">
                    <i class="fas fa-sync-alt"></i> Recarregar Página
                </button>
            </div>
        `;
        
        document.body.appendChild(errorDiv);
        
        errorLog('Erro crítico exibido', message);
    }

    /**
     * Realiza logout do usuário
     */
    async logout() {
        try {
            debugLog('Realizando logout...');
            
            this.showGlobalLoading(true, 'Fazendo logout...');
            
            await this.modules.auth.logout();
            
            this.currentUser = null;
            
            // Redirecionar para login
            this.modules.navigation.navigateTo('login');
            
            this.showNotification('Logout realizado com sucesso.', 'success');
            
        } catch (error) {
            errorLog('Erro no logout', error);
            this.showNotification('Erro ao fazer logout.', 'error');
        } finally {
            this.showGlobalLoading(false);
        }
    }

    /**
     * Retorna informações sobre o estado da aplicação
     * @returns {Object} - Estado da aplicação
     */
    getAppState() {
        return {
            isInitialized: this.isInitialized,
            currentUser: this.currentUser,
            isAuthenticated: !!this.currentUser,
            modules: Object.keys(this.modules),
            version: APP_CONFIG.VERSION
        };
    }

    /**
     * Reinicia a aplicação
     */
    restart() {
        debugLog('Reiniciando aplicação...');
        window.location.reload();
    }
}

// Criar instância global da aplicação
window.app = new App();

// Expor métodos úteis globalmente
window.showNotification = (message, type, duration) => {
    if (window.app) {
        window.app.showNotification(message, type, duration);
    }
};

window.showGlobalLoading = (show, text) => {
    if (window.app) {
        window.app.showGlobalLoading(show, text);
    }
};

debugLog('Aplicação ABITUS inicializada');