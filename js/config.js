/**
 * Configurações da aplicação ABITUS
 * Contém URLs da API, endpoints e configurações gerais
 */

// Configuração da API
const API_CONFIG = {
    // URL base da API
    BASE_URL: 'https://abitus.onrender.com/api',
    
    // Endpoints de autenticação
    AUTH: {
        LOGIN: '/auth/login',
        REFRESH_TOKEN: '/auth/refresh'
    },
    
    // Endpoints de ocorrências
    OCORRENCIAS: {
        LIST: '/ocorrencia-resource',
        CREATE: '/ocorrencia-resource',
        BY_ID: '/ocorrencia-resource/{id}',
        UPDATE: '/ocorrencia-resource/{id}',
        DELETE: '/ocorrencia-resource/{id}',
        MOTIVOS: '/motivos',
        DELEGACIAS: '/delegacias',
        DELEGACIA_DIGITAL: '/ocorrencia-resource/delegacia-digital',
        VERIFICAR_DUPLICIDADE: '/ocorrencia-resource/verificar-duplicidade',
        INFORMACOES_DESAPARECIDO: '/ocorrencia-resource/informacoes-desaparecido'
    },
    
    // Endpoints de pessoas
    PESSOAS: {
        LIST: '/pessoa-resource',
        CREATE: '/pessoa-resource',
        BY_ID: '/pessoa-resource/{id}',
        UPDATE: '/pessoa-resource/{id}',
        DELETE: '/pessoa-resource/{id}',
        BUSCAR: '/pessoa-resource/buscar',
        INFORMACOES_DESAPARECIDO: '/pessoa-resource/informacoes-desaparecido',
        ABERTO: '/pessoa-resource/aberto',
        ABERTO_FILTRO: '/pessoa-resource/aberto-filtro',
        ABERTO_DINAMICO: '/pessoa-resource/aberto-dinamico',
        ABERTO_ESTATISTICO: '/pessoa-resource/aberto-estatistico'
    },
    
    // Configurações de timeout e headers
    TIMEOUT: 30000, // 30 segundos
    HEADERS: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
};

// Configurações da aplicação
const APP_CONFIG = {
    // Nome da aplicação
    APP_NAME: 'ABITUS - Sistema de Ocorrências',
    
    // Versão
    VERSION: '1.0.0',
    
    // Configurações de localStorage
    STORAGE_KEYS: {
        TOKEN: 'abitus_token',
        REFRESH_TOKEN: 'abitus_refresh_token',
        USER_DATA: 'abitus_user_data',
        LAST_LOGIN: 'abitus_last_login'
    },
    
    // Configurações de paginação
    PAGINATION: {
        DEFAULT_PAGE_SIZE: 20,
        MAX_PAGE_SIZE: 100
    },
    
    // Configurações de validação
    VALIDATION: {
        MIN_PASSWORD_LENGTH: 6,
        MAX_USERNAME_LENGTH: 50
    },
    
    // Mensagens padrão
    MESSAGES: {
        LOADING: 'Carregando...',
        ERROR_GENERIC: 'Ocorreu um erro inesperado. Tente novamente.',
        ERROR_NETWORK: 'Erro de conexão. Verifique sua internet.',
        ERROR_AUTH: 'Credenciais inválidas.',
        ERROR_TOKEN_EXPIRED: 'Sessão expirada. Faça login novamente.',
        SUCCESS_LOGIN: 'Login realizado com sucesso!',
        SUCCESS_LOGOUT: 'Logout realizado com sucesso!'
    }
};

// Configurações de desenvolvimento/produção
const ENV_CONFIG = {
    // Determina se está em modo de desenvolvimento
    IS_DEVELOPMENT: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',
    
    // Configurações de log
    ENABLE_CONSOLE_LOGS: true,
    
    // Configurações de debug
    DEBUG_MODE: false
};

// Função para log condicional
function debugLog(message, data = null) {
    if (ENV_CONFIG.ENABLE_CONSOLE_LOGS) {
        if (data) {
            console.log(`[ABITUS] ${message}`, data);
        } else {
            console.log(`[ABITUS] ${message}`);
        }
    }
}

// Função para log de erros
function errorLog(message, error = null) {
    console.error(`[ABITUS ERROR] ${message}`, error);
}

// Exportar configurações para uso global
window.API_CONFIG = API_CONFIG;
window.APP_CONFIG = APP_CONFIG;
window.ENV_CONFIG = ENV_CONFIG;
window.debugLog = debugLog;
window.errorLog = errorLog;

// Log de inicialização
debugLog('Configurações carregadas', {
    apiBaseUrl: API_CONFIG.BASE_URL,
    appName: APP_CONFIG.APP_NAME,
    version: APP_CONFIG.VERSION,
    isDevelopment: ENV_CONFIG.IS_DEVELOPMENT
});