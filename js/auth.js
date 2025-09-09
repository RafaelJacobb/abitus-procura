/**
 * Módulo de Autenticação
 * Gerencia login, logout e controle de sessão do usuário
 */

class AuthManager {
    constructor() {
        this.isInitialized = false;
        this.currentUser = null;
        this.loginForm = null;
        this.init();
    }

    /**
     * Inicializa o gerenciador de autenticação
     */
    init() {
        debugLog('Inicializando gerenciador de autenticação');
        
        // Aguardar o DOM estar pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
        } else {
            this.setupEventListeners();
        }
        
        this.isInitialized = true;
    }

    /**
     * Configura os event listeners para autenticação
     */
    setupEventListeners() {
        // Formulário de login
        this.loginForm = document.getElementById('loginForm');
        if (this.loginForm) {
            this.loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }

        // Botão de logout
        const logoutBtn = document.getElementById('btnLogout');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => this.handleLogout());
        }

        // Verificar se já está autenticado ao carregar a página
        this.checkAuthStatus();
    }

    /**
     * Verifica o status de autenticação atual
     */
    checkAuthStatus() {
        debugLog('Verificando status de autenticação');
        
        if (apiService.isAuthenticated()) {
            this.loadUserData();
            this.showAuthenticatedState();
        } else {
            this.showUnauthenticatedState();
        }
    }

    /**
     * Carrega os dados do usuário do localStorage
     */
    loadUserData() {
        try {
            const userData = localStorage.getItem(APP_CONFIG.STORAGE_KEYS.USER_DATA);
            if (userData) {
                this.currentUser = JSON.parse(userData);
                debugLog('Dados do usuário carregados', this.currentUser);
            }
        } catch (error) {
            errorLog('Erro ao carregar dados do usuário', error);
            this.currentUser = null;
        }
    }

    /**
     * Manipula o evento de login
     * @param {Event} event - Evento do formulário
     */
    async handleLogin(event) {
        event.preventDefault();
        
        // Obter dados do formulário de forma mais robusta
        const form = event.target || this.loginForm;
        const usernameField = form.querySelector('#username') || document.getElementById('username');
        const passwordField = form.querySelector('#password') || document.getElementById('password');
        
        const credentials = {
            username: usernameField?.value?.trim() || '',
            password: passwordField?.value?.trim() || ''
        };

        // Validar campos
        if (!this.validateLoginForm(credentials)) {
            return;
        }

        try {
            this.showLoading(true);
            this.clearErrorMessage();
            
            debugLog('Tentando fazer login', { username: credentials.username });
            
            // Fazer login via API
            const response = await apiService.login(credentials);
            
            // Salvar dados do usuário
            this.currentUser = response.user || { username: credentials.username };
            
            // Mostrar estado autenticado
            this.showAuthenticatedState();
            
            // Navegar para dashboard
            if (window.navigationManager) {
                window.navigationManager.navigateTo('dashboard');
            }
            
            this.showSuccessMessage(APP_CONFIG.MESSAGES.SUCCESS_LOGIN);
            
        } catch (error) {
            errorLog('Erro no login', error);
            this.showErrorMessage(error.message || APP_CONFIG.MESSAGES.ERROR_AUTH);
        } finally {
            this.showLoading(false);
        }
    }

    /**
     * Manipula o logout do usuário
     */
    async handleLogout() {
        try {
            debugLog('Fazendo logout');
            
            // Limpar dados de autenticação
            apiService.logout();
            this.currentUser = null;
            
            // Mostrar estado não autenticado
            this.showUnauthenticatedState();
            
            // Navegar para login
            if (window.navigationManager) {
                window.navigationManager.navigateTo('login');
            }
            
            this.showSuccessMessage(APP_CONFIG.MESSAGES.SUCCESS_LOGOUT);
            
        } catch (error) {
            errorLog('Erro no logout', error);
        }
    }

    /**
     * Valida o formulário de login
     * @param {Object} credentials - Credenciais do usuário
     * @returns {boolean} - True se válido
     */
    validateLoginForm(credentials) {
        if (!credentials.username) {
            this.showErrorMessage('Por favor, informe o usuário.');
            return false;
        }
        
        if (!credentials.password) {
            this.showErrorMessage('Por favor, informe a senha.');
            return false;
        }
        
        if (credentials.username.length > APP_CONFIG.VALIDATION.MAX_USERNAME_LENGTH) {
            this.showErrorMessage('Nome de usuário muito longo.');
            return false;
        }
        
        if (credentials.password.length < APP_CONFIG.VALIDATION.MIN_PASSWORD_LENGTH) {
            this.showErrorMessage('Senha deve ter pelo menos 6 caracteres.');
            return false;
        }
        
        return true;
    }

    /**
     * Mostra o estado autenticado da interface
     */
    showAuthenticatedState() {
        debugLog('Mostrando estado autenticado');
        
        // Mostrar navegação principal
        const mainNav = document.getElementById('mainNav');
        if (mainNav) {
            mainNav.style.display = 'block';
        }
        
        // Mostrar menu do usuário
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = 'flex';
        }
        
        // Atualizar nome do usuário
        const userNameElement = document.getElementById('userName');
        if (userNameElement && this.currentUser) {
            userNameElement.textContent = this.currentUser.name || this.currentUser.username || 'Usuário';
        }
        
        // Limpar formulário de login
        if (this.loginForm) {
            this.loginForm.reset();
        }
    }

    /**
     * Mostra o estado não autenticado da interface
     */
    showUnauthenticatedState() {
        debugLog('Mostrando estado não autenticado');
        
        // Ocultar navegação principal
        const mainNav = document.getElementById('mainNav');
        if (mainNav) {
            mainNav.style.display = 'none';
        }
        
        // Ocultar menu do usuário
        const userMenu = document.getElementById('userMenu');
        if (userMenu) {
            userMenu.style.display = 'none';
        }
        
        // Limpar nome do usuário
        const userNameElement = document.getElementById('userName');
        if (userNameElement) {
            userNameElement.textContent = '';
        }
    }

    /**
     * Mostra/oculta o loading
     * @param {boolean} show - Se deve mostrar o loading
     */
    showLoading(show) {
        const loadingOverlay = document.getElementById('loadingOverlay');
        if (loadingOverlay) {
            loadingOverlay.style.display = show ? 'flex' : 'none';
        }
        
        // Desabilitar botão de login durante o loading
        const loginBtn = document.getElementById('btnLogin');
        if (loginBtn) {
            loginBtn.disabled = show;
            loginBtn.innerHTML = show ? 
                '<i class="fas fa-spinner fa-spin"></i> Entrando...' : 
                '<i class="fas fa-sign-in-alt"></i> Entrar';
        }
    }

    /**
     * Mostra mensagem de erro
     * @param {string} message - Mensagem de erro
     */
    showErrorMessage(message) {
        const errorElement = document.getElementById('loginError');
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
            
            // Auto-ocultar após 5 segundos
            setTimeout(() => {
                this.clearErrorMessage();
            }, 5000);
        }
    }

    /**
     * Limpa a mensagem de erro
     */
    clearErrorMessage() {
        const errorElement = document.getElementById('loginError');
        if (errorElement) {
            errorElement.style.display = 'none';
            errorElement.textContent = '';
        }
    }

    /**
     * Mostra mensagem de sucesso
     * @param {string} message - Mensagem de sucesso
     */
    showSuccessMessage(message) {
        // Implementar notificação de sucesso se necessário
        debugLog('Sucesso:', message);
    }

    /**
     * Tenta renovar o token automaticamente
     */
    async tryRefreshToken() {
        try {
            debugLog('Tentando renovar token');
            
            await apiService.refreshToken();
            this.loadUserData();
            
            debugLog('Token renovado com sucesso');
            return true;
            
        } catch (error) {
            errorLog('Erro ao renovar token', error);
            
            // Se falhar, fazer logout
            this.handleLogout();
            return false;
        }
    }

    /**
     * Verifica se o usuário está autenticado
     * @returns {boolean} - True se autenticado
     */
    isAuthenticated() {
        return apiService.isAuthenticated() && this.currentUser !== null;
    }

    /**
     * Obtém os dados do usuário atual
     * @returns {Object|null} - Dados do usuário ou null
     */
    getCurrentUser() {
        return this.currentUser;
    }

    /**
     * Força a verificação de autenticação
     * Útil para páginas que requerem autenticação
     */
    requireAuth() {
        if (!this.isAuthenticated()) {
            debugLog('Autenticação requerida, redirecionando para login');
            
            if (window.navigationManager) {
                window.navigationManager.navigateTo('login');
            }
            
            return false;
        }
        
        return true;
    }
}

// Criar instância global do gerenciador de autenticação
window.authManager = new AuthManager();

debugLog('Gerenciador de autenticação inicializado');