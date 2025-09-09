/**
 * Módulo de API para comunicação com o backend ABITUS
 * Gerencia todas as requisições HTTP e tratamento de respostas
 */

class ApiService {
    constructor() {
        this.baseUrl = API_CONFIG.BASE_URL;
        this.timeout = API_CONFIG.TIMEOUT;
        this.defaultHeaders = { ...API_CONFIG.HEADERS };
        this.isInitialized = false;
        this.isOfflineMode = false;
        this.offlineDetected = false;
    }

    /**
     * Inicializa o serviço de API
     */
    async init() {
        debugLog('Inicializando ApiService');
        
        // Verificar se há token válido no localStorage
        const token = this.getAuthToken();
        if (token) {
            debugLog('Token encontrado no localStorage');
            // Token será validado na primeira requisição real
        }
        
        this.isInitialized = true;
        debugLog('ApiService inicializado');
    }

    /**
     * Método genérico para fazer requisições HTTP
     * @param {string} endpoint - Endpoint da API
     * @param {Object} options - Opções da requisição
     * @returns {Promise} - Promise com a resposta da API
     */
    async makeRequest(endpoint, options = {}) {
        // Verificar se deve usar modo offline
        if (this.isOfflineMode || this.offlineDetected) {
            return this.handleOfflineRequest(endpoint, options);
        }

        const url = `${this.baseUrl}${endpoint}`;
        
        // Configurações padrão da requisição
        const config = {
            method: options.method || 'GET',
            headers: {
                ...this.defaultHeaders,
                ...options.headers
            },
            ...options
        };

        // Adicionar token de autorização se disponível
        const token = this.getAuthToken();
        if (token) {
            config.headers['Authorization'] = `Bearer ${token}`;
        }

        // Adicionar body se fornecido
        if (options.body && typeof options.body === 'object') {
            config.body = JSON.stringify(options.body);
        }

        debugLog(`Fazendo requisição: ${config.method} ${url}`, config);

        try {
            // Criar promise com timeout
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), this.timeout);
            
            config.signal = controller.signal;

            const response = await fetch(url, config);
            clearTimeout(timeoutId);

            debugLog(`Resposta recebida: ${response.status}`, response);

            // Verificar se a resposta foi bem-sucedida
            if (!response.ok) {
                await this.handleErrorResponse(response);
            }

            // Tentar fazer parse do JSON
            const data = await this.parseResponse(response);
            return data;

        } catch (error) {
            errorLog('Erro na requisição', error);
            
            if (error.name === 'AbortError') {
                throw new Error(APP_CONFIG.MESSAGES.ERROR_NETWORK);
            }
            
            // Detectar problemas de conectividade e ativar modo offline
            if (error.message.includes('Failed to fetch') || 
                error.message.includes('NetworkError') ||
                error.message.includes('ERR_NETWORK')) {
                
                debugLog('API indisponível, ativando modo offline');
                this.offlineDetected = true;
                return this.handleOfflineRequest(endpoint, options);
            }
            
            throw error;
        }
    }

    /**
     * Faz parse da resposta da API
     * @param {Response} response - Resposta do fetch
     * @returns {Promise} - Dados parseados
     */
    async parseResponse(response) {
        const contentType = response.headers.get('content-type');
        
        if (contentType && contentType.includes('application/json')) {
            return await response.json();
        }
        
        return await response.text();
    }

    /**
     * Trata erros de resposta da API
     * @param {Response} response - Resposta com erro
     */
    async handleErrorResponse(response) {
        let errorMessage = APP_CONFIG.MESSAGES.ERROR_GENERIC;
        
        try {
            const errorData = await response.json();
            errorMessage = errorData.message || errorData.error || errorMessage;
        } catch (e) {
            // Se não conseguir fazer parse do erro, usar mensagem padrão
        }

        // Tratar diferentes códigos de status
        switch (response.status) {
            case 401:
                errorMessage = APP_CONFIG.MESSAGES.ERROR_TOKEN_EXPIRED;
                this.handleTokenExpired();
                break;
            case 403:
                errorMessage = 'Acesso negado.';
                break;
            case 404:
                errorMessage = 'Recurso não encontrado.';
                break;
            case 500:
                errorMessage = 'Erro interno do servidor.';
                break;
        }

        throw new Error(errorMessage);
    }

    /**
     * Trata token expirado
     */
    handleTokenExpired() {
        debugLog('Token expirado, redirecionando para login');
        this.clearAuthData();
        
        // Redirecionar para login se não estiver na página de login
        if (window.location.hash !== '#login') {
            window.location.hash = '#login';
        }
    }

    /**
     * Obtém o token de autenticação do localStorage
     * @returns {string|null} - Token de autenticação
     */
    getAuthToken() {
        return localStorage.getItem(APP_CONFIG.STORAGE_KEYS.TOKEN);
    }

    /**
     * Obtém o refresh token do localStorage
     * @returns {string|null} - Refresh token
     */
    getRefreshToken() {
        return localStorage.getItem(APP_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
    }

    /**
     * Manipula requisições quando a API está offline
     * @param {string} endpoint - Endpoint da requisição
     * @param {Object} options - Opções da requisição
     * @returns {Promise} - Resposta simulada
     */
    async handleOfflineRequest(endpoint, options = {}) {
        debugLog('Modo offline ativo - usando dados simulados para:', endpoint);
        
        // Verificar se os dados simulados estão disponíveis
        if (!window.mockData) {
            throw new Error('Dados simulados não disponíveis. Verifique se mock-data.js foi carregado.');
        }

        // Simular delay de rede
        await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));

        const method = options.method || 'GET';
        const body = options.body || null;

        try {
            // Roteamento para diferentes endpoints
            switch (endpoint) {
                case API_CONFIG.AUTH.LOGIN:
                    if (method === 'POST') {
                        return window.mockData.login(body);
                    }
                    break;

                case API_CONFIG.AUTH.REFRESH_TOKEN:
                    if (method === 'POST') {
                        return window.mockData.refreshToken();
                    }
                    break;

                case API_CONFIG.OCORRENCIAS.LIST:
                    if (method === 'GET') {
                        return window.mockData.getOcorrencias();
                    } else if (method === 'POST') {
                        return window.mockData.createOcorrencia(body);
                    }
                    break;

                case API_CONFIG.PESSOAS.LIST:
                    if (method === 'GET') {
                        return window.mockData.getPessoas();
                    }
                    break;

                case API_CONFIG.OCORRENCIAS.MOTIVOS:
                    if (method === 'GET') {
                        return window.mockData.getMotivos();
                    }
                    break;

                case API_CONFIG.OCORRENCIAS.DELEGACIAS:
                    if (method === 'GET') {
                        return window.mockData.getDelegacias();
                    }
                    break;

                default:
                    // Para endpoints não mapeados, retornar dados genéricos
                    if (endpoint.includes('estatisticas')) {
                        return window.mockData.getEstatisticas();
                    }
                    
                    throw new Error(`Endpoint não suportado no modo offline: ${endpoint}`);
            }
        } catch (error) {
            errorLog('Erro no modo offline:', error);
            throw error;
        }
    }

    /**
     * Força o modo offline
     */
    enableOfflineMode() {
        this.isOfflineMode = true;
        debugLog('Modo offline forçado ativado');
    }

    /**
     * Desativa o modo offline
     */
    disableOfflineMode() {
        this.isOfflineMode = false;
        this.offlineDetected = false;
        debugLog('Modo offline desativado');
    }

    /**
     * Verifica se está em modo offline
     */
    isOffline() {
        return this.isOfflineMode || this.offlineDetected;
    }

    /**
     * Salva os dados de autenticação
     * @param {Object} authData - Dados de autenticação
     */
    setAuthData(authData) {
        if (authData.token) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.TOKEN, authData.token);
        }
        if (authData.refreshToken) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.REFRESH_TOKEN, authData.refreshToken);
        }
        if (authData.user) {
            localStorage.setItem(APP_CONFIG.STORAGE_KEYS.USER_DATA, JSON.stringify(authData.user));
        }
        localStorage.setItem(APP_CONFIG.STORAGE_KEYS.LAST_LOGIN, new Date().toISOString());
    }

    /**
     * Limpa os dados de autenticação
     */
    clearAuthData() {
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.TOKEN);
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.USER_DATA);
        localStorage.removeItem(APP_CONFIG.STORAGE_KEYS.LAST_LOGIN);
    }

    /**
     * Verifica se o usuário está autenticado
     * @returns {boolean} - True se autenticado
     */
    isAuthenticated() {
        return !!this.getAuthToken();
    }

    // === MÉTODOS DE AUTENTICAÇÃO ===

    /**
     * Realiza login na API
     * @param {Object} credentials - Credenciais de login
     * @returns {Promise} - Dados do usuário autenticado
     */
    async login(credentials) {
        const response = await this.makeRequest(API_CONFIG.AUTH.LOGIN, {
            method: 'POST',
            body: credentials
        });

        if (response) {
            this.setAuthData(response);
            debugLog('Login realizado com sucesso', response);
        }

        return response;
    }

    /**
     * Atualiza o token JWT
     * @returns {Promise} - Novo token
     */
    async refreshToken() {
        const refreshToken = this.getRefreshToken();
        
        if (!refreshToken) {
            throw new Error('Refresh token não encontrado');
        }

        const response = await this.makeRequest(API_CONFIG.AUTH.REFRESH_TOKEN, {
            method: 'POST',
            body: { refreshToken }
        });

        if (response && response.token) {
            this.setAuthData(response);
            debugLog('Token atualizado com sucesso');
        }

        return response;
    }

    /**
     * Realiza logout
     */
    logout() {
        this.clearAuthData();
        debugLog('Logout realizado');
    }

    // === MÉTODOS DE OCORRÊNCIAS ===

    /**
     * Busca informações de desaparecidos
     * @param {Object} params - Parâmetros de busca
     * @returns {Promise} - Lista de desaparecidos
     */
    async getInformacoesDesaparecido(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `${API_CONFIG.OCORRENCIAS.INFORMACOES_DESAPARECIDO}${queryString ? `?${queryString}` : ''}`;
        
        return await this.makeRequest(endpoint);
    }

    /**
     * Cria informação de desaparecido
     * @param {Object} data - Dados do desaparecido
     * @returns {Promise} - Resposta da API
     */
    async createInformacaoDesaparecido(data) {
        return await this.makeRequest(API_CONFIG.OCORRENCIAS.INFORMACOES_DESAPARECIDO, {
            method: 'POST',
            body: data
        });
    }

    /**
     * Cria ocorrência na delegacia digital
     * @param {Object} data - Dados da ocorrência
     * @returns {Promise} - Resposta da API
     */
    async createOcorrenciaDelegaciaDigital(data) {
        return await this.makeRequest(API_CONFIG.OCORRENCIAS.DELEGACIA_DIGITAL, {
            method: 'POST',
            body: data
        });
    }

    /**
     * Verifica duplicidade de ocorrência
     * @param {Object} data - Dados para verificação
     * @returns {Promise} - Resultado da verificação
     */
    async verificarDuplicidadeOcorrencia(data) {
        return await this.makeRequest(API_CONFIG.OCORRENCIAS.VERIFICAR_DUPLICIDADE, {
            method: 'POST',
            body: data
        });
    }

    /**
     * Busca motivos de ocorrência
     * @returns {Promise} - Lista de motivos
     */
    async getMotivos() {
        return await this.makeRequest(API_CONFIG.OCORRENCIAS.MOTIVOS);
    }

    /**
     * Busca delegacias
     * @returns {Promise} - Lista de delegacias
     */
    async getDelegacias() {
        return await this.makeRequest(API_CONFIG.OCORRENCIAS.DELEGACIAS);
    }

    // === MÉTODOS DE PESSOAS ===

    /**
     * Busca pessoa por ID
     * @param {string} id - ID da pessoa
     * @returns {Promise} - Dados da pessoa
     */
    async getPessoaById(id) {
        const endpoint = API_CONFIG.PESSOAS.BY_ID.replace('{id}', id);
        return await this.makeRequest(endpoint);
    }

    /**
     * Busca pessoas em aberto
     * @param {Object} params - Parâmetros de busca
     * @returns {Promise} - Lista de pessoas
     */
    async getPessoasAberto(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `${API_CONFIG.PESSOAS.ABERTO}${queryString ? `?${queryString}` : ''}`;
        
        return await this.makeRequest(endpoint);
    }

    /**
     * Busca pessoas com filtro
     * @param {Object} params - Parâmetros de filtro
     * @returns {Promise} - Lista filtrada de pessoas
     */
    async getPessoasAbertoFiltro(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `${API_CONFIG.PESSOAS.ABERTO_FILTRO}${queryString ? `?${queryString}` : ''}`;
        
        return await this.makeRequest(endpoint);
    }

    /**
     * Busca estatísticas de pessoas
     * @param {Object} params - Parâmetros para estatísticas
     * @returns {Promise} - Dados estatísticos
     */
    async getPessoasEstatistico(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `${API_CONFIG.PESSOAS.ABERTO_ESTATISTICO}${queryString ? `?${queryString}` : ''}`;
        
        return await this.makeRequest(endpoint);
    }

    /**
     * Busca pessoas com consulta dinâmica
     * @param {Object} params - Parâmetros dinâmicos
     * @returns {Promise} - Resultado da consulta dinâmica
     */
    async getPessoasDinamico(params = {}) {
        const queryString = new URLSearchParams(params).toString();
        const endpoint = `${API_CONFIG.PESSOAS.ABERTO_DINAMICO}${queryString ? `?${queryString}` : ''}`;
        
        return await this.makeRequest(endpoint);
    }
}

// Criar instância global do serviço de API
window.apiService = new ApiService();

debugLog('Serviço de API inicializado');