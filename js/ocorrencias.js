/**
 * Módulo de Ocorrências
 * Gerencia todas as funcionalidades relacionadas a ocorrências
 */

class OcorrenciasManager {
    constructor() {
        this.isInitialized = false;
        this.motivosCache = null;
        this.currentTab = 'delegacia-digital';
        this.init();
    }

    /**
     * Inicializa o gerenciador de ocorrências
     */
    init() {
        debugLog('Inicializando gerenciador de ocorrências');
        
        // Aguardar o DOM estar pronto
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.setupEventListeners());
        } else {
            this.setupEventListeners();
        }
        
        this.isInitialized = true;
    }

    /**
     * Configura os event listeners
     */
    setupEventListeners() {
        // Event listeners específicos serão adicionados quando as funcionalidades forem implementadas
        debugLog('Event listeners de ocorrências configurados');
    }

    /**
     * Carrega dados iniciais quando a página é acessada
     */
    async loadInitialData() {
        debugLog('Carregando dados iniciais de ocorrências');
        
        try {
            // Carregar motivos se ainda não foram carregados
            if (!this.motivosCache) {
                await this.loadMotivos();
            }
            
            // Configurar interface baseada na tab ativa
            this.setupCurrentTab();
            
        } catch (error) {
            errorLog('Erro ao carregar dados iniciais de ocorrências', error);
        }
    }

    /**
     * Configura a interface da tab atual
     */
    setupCurrentTab() {
        const activeTab = document.querySelector('#ocorrenciasPage .tab-btn.active');
        if (activeTab) {
            this.currentTab = activeTab.getAttribute('data-tab');
        }
        
        switch (this.currentTab) {
            case 'delegacia-digital':
                this.setupDelegaciaDigital();
                break;
            case 'desaparecidos':
                this.setupDesaparecidos();
                break;
            case 'motivos':
                this.setupMotivos();
                break;
        }
    }

    /**
     * Configura a seção de Delegacia Digital
     */
    setupDelegaciaDigital() {
        debugLog('Configurando Delegacia Digital');
        
        const container = document.getElementById('delegacia-digital');
        if (!container) return;
        
        // Limpar conteúdo existente
        container.innerHTML = `
            <div class="delegacia-digital-content">
                <h3><i class="fas fa-building"></i> Delegacia Digital</h3>
                <p class="section-description">Registre ocorrências através da delegacia digital.</p>
                
                <div class="action-cards">
                    <div class="action-card">
                        <div class="card-icon">
                            <i class="fas fa-plus-circle"></i>
                        </div>
                        <h4>Nova Ocorrência</h4>
                        <p>Registrar uma nova ocorrência na delegacia digital</p>
                        <button class="btn-primary" id="btnNovaOcorrencia">
                            <i class="fas fa-plus"></i> Criar Ocorrência
                        </button>
                    </div>
                    
                    <div class="action-card">
                        <div class="card-icon">
                            <i class="fas fa-search"></i>
                        </div>
                        <h4>Verificar Duplicidade</h4>
                        <p>Verificar se já existe ocorrência similar</p>
                        <button class="btn-secondary" id="btnVerificarDuplicidade">
                            <i class="fas fa-search"></i> Verificar
                        </button>
                    </div>
                </div>
                
                <div id="ocorrenciaForm" class="form-container" style="display: none;">
                    <!-- Formulário será inserido dinamicamente -->
                </div>
                
                <div id="duplicidadeForm" class="form-container" style="display: none;">
                    <!-- Formulário de verificação será inserido dinamicamente -->
                </div>
            </div>
        `;
        
        // Configurar event listeners
        const btnNovaOcorrencia = container.querySelector('#btnNovaOcorrencia');
        const btnVerificarDuplicidade = container.querySelector('#btnVerificarDuplicidade');
        
        if (btnNovaOcorrencia) {
            btnNovaOcorrencia.addEventListener('click', () => this.showNovaOcorrenciaForm());
        }
        
        if (btnVerificarDuplicidade) {
            btnVerificarDuplicidade.addEventListener('click', () => this.showVerificarDuplicidadeForm());
        }
    }

    /**
     * Configura a seção de Desaparecidos
     */
    setupDesaparecidos() {
        debugLog('Configurando Desaparecidos');
        
        const container = document.getElementById('desaparecidos');
        if (!container) return;
        
        container.innerHTML = `
            <div class="desaparecidos-content">
                <h3><i class="fas fa-user-times"></i> Informações de Desaparecidos</h3>
                <p class="section-description">Gerencie informações sobre pessoas desaparecidas.</p>
                
                <div class="action-cards">
                    <div class="action-card">
                        <div class="card-icon">
                            <i class="fas fa-plus-circle"></i>
                        </div>
                        <h4>Registrar Desaparecido</h4>
                        <p>Registrar informações de pessoa desaparecida</p>
                        <button class="btn-primary" id="btnRegistrarDesaparecido">
                            <i class="fas fa-plus"></i> Registrar
                        </button>
                    </div>
                    
                    <div class="action-card">
                        <div class="card-icon">
                            <i class="fas fa-list"></i>
                        </div>
                        <h4>Listar Desaparecidos</h4>
                        <p>Visualizar lista de pessoas desaparecidas</p>
                        <button class="btn-secondary" id="btnListarDesaparecidos">
                            <i class="fas fa-list"></i> Listar
                        </button>
                    </div>
                </div>
                
                <div id="desaparecidoForm" class="form-container" style="display: none;">
                    <!-- Formulário será inserido dinamicamente -->
                </div>
                
                <div id="listaDesaparecidos" class="list-container" style="display: none;">
                    <!-- Lista será inserida dinamicamente -->
                </div>
            </div>
        `;
        
        // Configurar event listeners
        const btnRegistrar = container.querySelector('#btnRegistrarDesaparecido');
        const btnListar = container.querySelector('#btnListarDesaparecidos');
        
        if (btnRegistrar) {
            btnRegistrar.addEventListener('click', () => this.showRegistrarDesaparecidoForm());
        }
        
        if (btnListar) {
            btnListar.addEventListener('click', () => this.showListaDesaparecidos());
        }
    }

    /**
     * Configura a seção de Motivos
     */
    async setupMotivos() {
        debugLog('Configurando Motivos');
        
        const container = document.getElementById('motivos');
        if (!container) return;
        
        container.innerHTML = `
            <div class="motivos-content">
                <h3><i class="fas fa-tags"></i> Motivos de Ocorrência</h3>
                <p class="section-description">Lista de motivos disponíveis no sistema.</p>
                
                <div class="motivos-actions">
                    <button class="btn-primary" id="btnRecarregarMotivos">
                        <i class="fas fa-sync-alt"></i> Recarregar
                    </button>
                </div>
                
                <div id="motivosList" class="motivos-list">
                    <div class="loading-message">
                        <i class="fas fa-spinner fa-spin"></i> Carregando motivos...
                    </div>
                </div>
            </div>
        `;
        
        // Configurar event listener para recarregar
        const btnRecarregar = container.querySelector('#btnRecarregarMotivos');
        if (btnRecarregar) {
            btnRecarregar.addEventListener('click', () => this.reloadMotivos());
        }
        
        // Carregar e exibir motivos
        await this.displayMotivos();
    }

    /**
     * Carrega os motivos da API
     */
    async loadMotivos() {
        try {
            debugLog('Carregando motivos da API');
            
            const motivos = await apiService.getMotivos();
            this.motivosCache = motivos;
            
            debugLog('Motivos carregados', motivos);
            return motivos;
            
        } catch (error) {
            errorLog('Erro ao carregar motivos', error);
            throw error;
        }
    }

    /**
     * Recarrega os motivos
     */
    async reloadMotivos() {
        this.motivosCache = null;
        await this.loadMotivos();
        await this.displayMotivos();
    }

    /**
     * Exibe os motivos na interface
     */
    async displayMotivos() {
        const container = document.getElementById('motivosList');
        if (!container) return;
        
        try {
            // Carregar motivos se não estiverem em cache
            if (!this.motivosCache) {
                await this.loadMotivos();
            }
            
            if (!this.motivosCache || this.motivosCache.length === 0) {
                container.innerHTML = `
                    <div class="empty-message">
                        <i class="fas fa-exclamation-circle"></i>
                        <p>Nenhum motivo encontrado.</p>
                    </div>
                `;
                return;
            }
            
            // Gerar HTML da lista de motivos
            const motivosHtml = this.motivosCache.map(motivo => `
                <div class="motivo-item">
                    <div class="motivo-info">
                        <h4>${motivo.nome || motivo.descricao || 'Motivo sem nome'}</h4>
                        <p>${motivo.descricao || 'Sem descrição'}</p>
                        ${motivo.codigo ? `<span class="motivo-codigo">Código: ${motivo.codigo}</span>` : ''}
                    </div>
                </div>
            `).join('');
            
            container.innerHTML = `
                <div class="motivos-grid">
                    ${motivosHtml}
                </div>
            `;
            
        } catch (error) {
            errorLog('Erro ao exibir motivos', error);
            container.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Erro ao carregar motivos: ${error.message}</p>
                    <button class="btn-secondary" onclick="window.ocorrenciasManager.reloadMotivos()">
                        <i class="fas fa-retry"></i> Tentar Novamente
                    </button>
                </div>
            `;
        }
    }

    /**
     * Mostra o formulário de nova ocorrência
     */
    showNovaOcorrenciaForm() {
        debugLog('Mostrando formulário de nova ocorrência');
        
        const container = document.getElementById('ocorrenciaForm');
        if (!container) return;
        
        container.innerHTML = `
            <div class="form-header">
                <h4><i class="fas fa-plus-circle"></i> Nova Ocorrência - Delegacia Digital</h4>
                <button class="btn-close" id="btnCloseOcorrenciaForm">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <form id="novaOcorrenciaForm" class="ocorrencia-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="tipoOcorrencia">Tipo de Ocorrência:</label>
                        <select id="tipoOcorrencia" name="tipoOcorrencia" required>
                            <option value="">Selecione o tipo</option>
                            <option value="furto">Furto</option>
                            <option value="roubo">Roubo</option>
                            <option value="dano">Dano</option>
                            <option value="outros">Outros</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="dataOcorrencia">Data da Ocorrência:</label>
                        <input type="datetime-local" id="dataOcorrencia" name="dataOcorrencia" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="localOcorrencia">Local da Ocorrência:</label>
                    <input type="text" id="localOcorrencia" name="localOcorrencia" placeholder="Endereço completo" required>
                </div>
                
                <div class="form-group">
                    <label for="descricaoOcorrencia">Descrição da Ocorrência:</label>
                    <textarea id="descricaoOcorrencia" name="descricaoOcorrencia" rows="4" placeholder="Descreva detalhadamente o que aconteceu" required></textarea>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn-secondary" id="btnCancelOcorrencia">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-save"></i> Registrar Ocorrência
                    </button>
                </div>
            </form>
        `;
        
        container.style.display = 'block';
        
        // Configurar event listeners
        const form = container.querySelector('#novaOcorrenciaForm');
        const btnClose = container.querySelector('#btnCloseOcorrenciaForm');
        const btnCancel = container.querySelector('#btnCancelOcorrencia');
        
        if (form) {
            form.addEventListener('submit', (e) => this.handleNovaOcorrencia(e));
        }
        
        if (btnClose) {
            btnClose.addEventListener('click', () => this.hideOcorrenciaForm());
        }
        
        if (btnCancel) {
            btnCancel.addEventListener('click', () => this.hideOcorrenciaForm());
        }
    }

    /**
     * Oculta o formulário de ocorrência
     */
    hideOcorrenciaForm() {
        const container = document.getElementById('ocorrenciaForm');
        if (container) {
            container.style.display = 'none';
        }
    }

    /**
     * Manipula o envio de nova ocorrência
     * @param {Event} event - Evento do formulário
     */
    async handleNovaOcorrencia(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const ocorrenciaData = {
            tipo: formData.get('tipoOcorrencia'),
            dataOcorrencia: formData.get('dataOcorrencia'),
            local: formData.get('localOcorrencia'),
            descricao: formData.get('descricaoOcorrencia')
        };
        
        try {
            debugLog('Registrando nova ocorrência', ocorrenciaData);
            
            // Mostrar loading
            const submitBtn = event.target.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registrando...';
            submitBtn.disabled = true;
            
            // Enviar para API
            const response = await apiService.createOcorrenciaDelegaciaDigital(ocorrenciaData);
            
            debugLog('Ocorrência registrada com sucesso', response);
            
            // Mostrar mensagem de sucesso
            this.showSuccessMessage('Ocorrência registrada com sucesso!');
            
            // Ocultar formulário
            this.hideOcorrenciaForm();
            
        } catch (error) {
            errorLog('Erro ao registrar ocorrência', error);
            this.showErrorMessage(error.message || 'Erro ao registrar ocorrência');
        } finally {
            // Restaurar botão
            const submitBtn = event.target.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<i class="fas fa-save"></i> Registrar Ocorrência';
                submitBtn.disabled = false;
            }
        }
    }

    /**
     * Mostra formulário de verificação de duplicidade
     */
    showVerificarDuplicidadeForm() {
        debugLog('Mostrando formulário de verificação de duplicidade');
        
        const container = document.getElementById('duplicidadeForm');
        if (!container) return;
        
        container.innerHTML = `
            <div class="form-header">
                <h4><i class="fas fa-search"></i> Verificar Duplicidade de Ocorrência</h4>
                <button class="btn-close" id="btnCloseDuplicidadeForm">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <form id="verificarDuplicidadeForm" class="duplicidade-form">
                <div class="form-row">
                    <div class="form-group">
                        <label for="tipoVerificacao">Tipo de Verificação:</label>
                        <select id="tipoVerificacao" name="tipoVerificacao" required>
                            <option value="">Selecione o tipo</option>
                            <option value="local_data">Local e Data</option>
                            <option value="descricao">Descrição Similar</option>
                            <option value="pessoa">Pessoa Envolvida</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="dataVerificacao">Data da Ocorrência:</label>
                        <input type="date" id="dataVerificacao" name="dataVerificacao" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label for="localVerificacao">Local da Ocorrência:</label>
                    <input type="text" id="localVerificacao" name="localVerificacao" placeholder="Endereço para verificação">
                </div>
                
                <div class="form-group">
                    <label for="descricaoVerificacao">Palavras-chave da Descrição:</label>
                    <input type="text" id="descricaoVerificacao" name="descricaoVerificacao" placeholder="Palavras-chave para busca">
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn-secondary" id="btnCancelDuplicidade">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-search"></i> Verificar Duplicidade
                    </button>
                </div>
            </form>
            
            <div id="resultadosDuplicidade" class="resultados-container" style="display: none;">
                <!-- Resultados serão inseridos aqui -->
            </div>
        `;
        
        container.style.display = 'block';
        
        // Configurar event listeners
        const form = container.querySelector('#verificarDuplicidadeForm');
        const btnClose = container.querySelector('#btnCloseDuplicidadeForm');
        const btnCancel = container.querySelector('#btnCancelDuplicidade');
        
        if (form) {
            form.addEventListener('submit', (e) => this.handleVerificarDuplicidade(e));
        }
        
        if (btnClose) {
            btnClose.addEventListener('click', () => this.hideDuplicidadeForm());
        }
        
        if (btnCancel) {
            btnCancel.addEventListener('click', () => this.hideDuplicidadeForm());
        }
    }

    /**
     * Mostra formulário de registro de desaparecido
     */
    showRegistrarDesaparecidoForm() {
        debugLog('Mostrando formulário de registro de desaparecido');
        
        const container = document.getElementById('desaparecidoForm');
        if (!container) return;
        
        container.innerHTML = `
            <div class="form-header">
                <h4><i class="fas fa-user-times"></i> Registrar Pessoa Desaparecida</h4>
                <button class="btn-close" id="btnCloseDesaparecidoForm">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <form id="registrarDesaparecidoForm" class="desaparecido-form">
                <div class="form-section">
                    <h5>Dados da Pessoa Desaparecida</h5>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="nomeDesaparecido">Nome Completo:</label>
                            <input type="text" id="nomeDesaparecido" name="nomeDesaparecido" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="idadeDesaparecido">Idade:</label>
                            <input type="number" id="idadeDesaparecido" name="idadeDesaparecido" min="0" max="120" required>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="cpfDesaparecido">CPF:</label>
                            <input type="text" id="cpfDesaparecido" name="cpfDesaparecido" placeholder="000.000.000-00">
                        </div>
                        
                        <div class="form-group">
                            <label for="sexoDesaparecido">Sexo:</label>
                            <select id="sexoDesaparecido" name="sexoDesaparecido" required>
                                <option value="">Selecione</option>
                                <option value="M">Masculino</option>
                                <option value="F">Feminino</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h5>Informações do Desaparecimento</h5>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="dataDesaparecimento">Data do Desaparecimento:</label>
                            <input type="datetime-local" id="dataDesaparecimento" name="dataDesaparecimento" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="localDesaparecimento">Local do Desaparecimento:</label>
                            <input type="text" id="localDesaparecimento" name="localDesaparecimento" placeholder="Endereço completo" required>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="circunstanciasDesaparecimento">Circunstâncias do Desaparecimento:</label>
                        <textarea id="circunstanciasDesaparecimento" name="circunstanciasDesaparecimento" rows="4" placeholder="Descreva as circunstâncias do desaparecimento" required></textarea>
                    </div>
                </div>
                
                <div class="form-section">
                    <h5>Dados do Comunicante</h5>
                    <div class="form-row">
                        <div class="form-group">
                            <label for="nomeComunicante">Nome do Comunicante:</label>
                            <input type="text" id="nomeComunicante" name="nomeComunicante" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="parentescoComunicante">Parentesco:</label>
                            <select id="parentescoComunicante" name="parentescoComunicante" required>
                                <option value="">Selecione</option>
                                <option value="pai">Pai</option>
                                <option value="mae">Mãe</option>
                                <option value="conjuge">Cônjuge</option>
                                <option value="irmao">Irmão/Irmã</option>
                                <option value="filho">Filho/Filha</option>
                                <option value="amigo">Amigo</option>
                                <option value="outro">Outro</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-group">
                        <label for="telefoneComunicante">Telefone do Comunicante:</label>
                        <input type="tel" id="telefoneComunicante" name="telefoneComunicante" placeholder="(00) 00000-0000" required>
                    </div>
                </div>
                
                <div class="form-actions">
                    <button type="button" class="btn-secondary" id="btnCancelDesaparecido">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                    <button type="submit" class="btn-primary">
                        <i class="fas fa-save"></i> Registrar Desaparecimento
                    </button>
                </div>
            </form>
        `;
        
        container.style.display = 'block';
        
        // Configurar event listeners
        const form = container.querySelector('#registrarDesaparecidoForm');
        const btnClose = container.querySelector('#btnCloseDesaparecidoForm');
        const btnCancel = container.querySelector('#btnCancelDesaparecido');
        
        if (form) {
            form.addEventListener('submit', (e) => this.handleRegistrarDesaparecido(e));
        }
        
        if (btnClose) {
            btnClose.addEventListener('click', () => this.hideDesaparecidoForm());
        }
        
        if (btnCancel) {
            btnCancel.addEventListener('click', () => this.hideDesaparecidoForm());
        }
    }

    /**
     * Mostra lista de desaparecidos
     */
    showListaDesaparecidos() {
        debugLog('Mostrando lista de desaparecidos');
        
        const container = document.getElementById('listaDesaparecidos');
        if (!container) return;
        
        container.innerHTML = `
            <div class="lista-header">
                <h4><i class="fas fa-list"></i> Lista de Pessoas Desaparecidas</h4>
                <div class="lista-actions">
                    <button class="btn-primary" id="btnNovoDesaparecido">
                        <i class="fas fa-plus"></i> Novo Registro
                    </button>
                    <button class="btn-secondary" id="btnRecarregarDesaparecidos">
                        <i class="fas fa-sync-alt"></i> Recarregar
                    </button>
                </div>
            </div>
            
            <div class="filtros-container">
                <div class="form-row">
                    <div class="form-group">
                        <label for="filtroNome">Nome:</label>
                        <input type="text" id="filtroNome" placeholder="Filtrar por nome">
                    </div>
                    
                    <div class="form-group">
                        <label for="filtroIdade">Idade:</label>
                        <select id="filtroIdade">
                            <option value="">Todas as idades</option>
                            <option value="0-17">Menor de idade (0-17)</option>
                            <option value="18-59">Adulto (18-59)</option>
                            <option value="60+">Idoso (60+)</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="filtroStatus">Status:</label>
                        <select id="filtroStatus">
                            <option value="">Todos os status</option>
                            <option value="ativo">Ativo</option>
                            <option value="encontrado">Encontrado</option>
                            <option value="arquivado">Arquivado</option>
                        </select>
                    </div>
                    
                    <button class="btn-primary" id="btnAplicarFiltros">
                        <i class="fas fa-filter"></i> Filtrar
                    </button>
                </div>
            </div>
            
            <div id="listaDesaparecidosContent" class="lista-content">
                <div class="loading-message">
                    <i class="fas fa-spinner fa-spin"></i> Carregando lista de desaparecidos...
                </div>
            </div>
        `;
        
        container.style.display = 'block';
        
        // Configurar event listeners
        const btnNovo = container.querySelector('#btnNovoDesaparecido');
        const btnRecarregar = container.querySelector('#btnRecarregarDesaparecidos');
        const btnFiltrar = container.querySelector('#btnAplicarFiltros');
        
        if (btnNovo) {
            btnNovo.addEventListener('click', () => this.showRegistrarDesaparecidoForm());
        }
        
        if (btnRecarregar) {
            btnRecarregar.addEventListener('click', () => this.loadDesaparecidos());
        }
        
        if (btnFiltrar) {
            btnFiltrar.addEventListener('click', () => this.aplicarFiltrosDesaparecidos());
        }
        
        // Carregar dados iniciais
        this.loadDesaparecidos();
    }

    /**
     * Oculta formulário de verificação de duplicidade
     */
    hideDuplicidadeForm() {
        const container = document.getElementById('duplicidadeForm');
        if (container) {
            container.style.display = 'none';
            container.innerHTML = '';
        }
    }
    
    /**
     * Oculta formulário de registro de desaparecido
     */
    hideDesaparecidoForm() {
        const container = document.getElementById('desaparecidoForm');
        if (container) {
            container.style.display = 'none';
            container.innerHTML = '';
        }
    }
    
    /**
     * Manipula verificação de duplicidade
     */
    async handleVerificarDuplicidade(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const dados = {
            tipo: formData.get('tipoVerificacao'),
            data: formData.get('dataVerificacao'),
            local: formData.get('localVerificacao'),
            descricao: formData.get('descricaoVerificacao')
        };
        
        debugLog('Verificando duplicidade:', dados);
        
        try {
            // Simular verificação de duplicidade
            const resultados = await this.verificarDuplicidade(dados);
            this.exibirResultadosDuplicidade(resultados);
            
        } catch (error) {
            debugLog('Erro ao verificar duplicidade:', error);
            this.showErrorMessage('Erro ao verificar duplicidade. Tente novamente.');
        }
    }
    
    /**
     * Manipula registro de desaparecido
     */
    async handleRegistrarDesaparecido(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const dados = {
            nome: formData.get('nomeDesaparecido'),
            idade: formData.get('idadeDesaparecido'),
            cpf: formData.get('cpfDesaparecido'),
            sexo: formData.get('sexoDesaparecido'),
            dataDesaparecimento: formData.get('dataDesaparecimento'),
            localDesaparecimento: formData.get('localDesaparecimento'),
            circunstancias: formData.get('circunstanciasDesaparecimento'),
            nomeComunicante: formData.get('nomeComunicante'),
            parentesco: formData.get('parentescoComunicante'),
            telefone: formData.get('telefoneComunicante')
        };
        
        debugLog('Registrando desaparecido:', dados);
        
        try {
            const resultado = await window.api.registrarDesaparecido(dados);
            this.showSuccessMessage('Desaparecimento registrado com sucesso!');
            this.hideDesaparecidoForm();
            
            // Recarregar lista se estiver visível
            const listaContainer = document.getElementById('listaDesaparecidos');
            if (listaContainer && listaContainer.style.display !== 'none') {
                this.loadDesaparecidos();
            }
            
        } catch (error) {
            debugLog('Erro ao registrar desaparecido:', error);
            this.showErrorMessage('Erro ao registrar desaparecimento. Tente novamente.');
        }
    }
    
    /**
     * Carrega lista de desaparecidos
     */
    async loadDesaparecidos() {
        const container = document.getElementById('listaDesaparecidosContent');
        if (!container) return;
        
        try {
            const desaparecidos = await window.api.getDesaparecidos();
            this.exibirListaDesaparecidos(desaparecidos);
            
        } catch (error) {
            debugLog('Erro ao carregar desaparecidos:', error);
            container.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    Erro ao carregar lista de desaparecidos.
                </div>
            `;
        }
    }
    
    /**
     * Exibe lista de desaparecidos
     */
    exibirListaDesaparecidos(desaparecidos) {
        const container = document.getElementById('listaDesaparecidosContent');
        if (!container) return;
        
        if (!desaparecidos || desaparecidos.length === 0) {
            container.innerHTML = `
                <div class="empty-message">
                    <i class="fas fa-info-circle"></i>
                    Nenhuma pessoa desaparecida encontrada.
                </div>
            `;
            return;
        }
        
        const html = desaparecidos.map(pessoa => `
            <div class="desaparecido-card" data-id="${pessoa.id}">
                <div class="card-header">
                    <h5>${pessoa.nome}</h5>
                    <span class="status-badge status-${pessoa.status}">${pessoa.status}</span>
                </div>
                
                <div class="card-content">
                    <div class="info-row">
                        <span><strong>Idade:</strong> ${pessoa.idade} anos</span>
                        <span><strong>Sexo:</strong> ${pessoa.sexo === 'M' ? 'Masculino' : 'Feminino'}</span>
                    </div>
                    
                    <div class="info-row">
                        <span><strong>Desaparecimento:</strong> ${new Date(pessoa.dataDesaparecimento).toLocaleDateString('pt-BR')}</span>
                        <span><strong>Local:</strong> ${pessoa.localDesaparecimento}</span>
                    </div>
                    
                    <div class="info-row">
                        <span><strong>Comunicante:</strong> ${pessoa.nomeComunicante} (${pessoa.parentesco})</span>
                    </div>
                </div>
                
                <div class="card-actions">
                    <button class="btn-secondary btn-sm" onclick="ocorrenciasManager.verDetalhesDesaparecido('${pessoa.id}')">
                        <i class="fas fa-eye"></i> Ver Detalhes
                    </button>
                    
                    <button class="btn-primary btn-sm" onclick="ocorrenciasManager.editarDesaparecido('${pessoa.id}')">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = html;
    }
    
    /**
     * Mostra mensagem de sucesso
     * @param {string} message - Mensagem de sucesso
     */
    showSuccessMessage(message) {
        // Implementar notificação de sucesso
        debugLog('Sucesso:', message);
        this.showNotification(message, 'success');
    }

    /**
     * Mostra mensagem de erro
     * @param {string} message - Mensagem de erro
     */
    showErrorMessage(message) {
        // Implementar notificação de erro
        errorLog('Erro:', message);
        this.showNotification(message, 'error');
    }
    
    /**
     * Sistema de notificações
     */
    showNotification(message, type = 'info') {
        // Criar container de notificações se não existir
        let container = document.getElementById('notificationsContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'notificationsContainer';
            container.className = 'notifications-container';
            document.body.appendChild(container);
        }
        
        // Criar notificação
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        
        const icon = type === 'success' ? 'check-circle' : 
                    type === 'error' ? 'exclamation-circle' : 'info-circle';
        
        notification.innerHTML = `
            <i class="fas fa-${icon}"></i>
            <span>${message}</span>
            <button class="notification-close">
                <i class="fas fa-times"></i>
            </button>
        `;
        
        // Adicionar event listener para fechar
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.remove();
        });
        
        // Adicionar ao container
        container.appendChild(notification);
        
        // Auto-remover após 5 segundos
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
     }
     
     /**
      * Verifica duplicidade de ocorrências
      */
     async verificarDuplicidade(dados) {
         debugLog('Verificando duplicidade com dados:', dados);
         
         // Simular verificação de duplicidade
         return new Promise((resolve) => {
             setTimeout(() => {
                 const resultados = [
                     {
                         id: '001',
                         data: dados.data,
                         local: 'Rua das Flores, 123',
                         descricao: 'Furto de veículo',
                         similaridade: 85
                     },
                     {
                         id: '002',
                         data: dados.data,
                         local: dados.local,
                         descricao: 'Roubo de celular',
                         similaridade: 70
                     }
                 ];
                 resolve(resultados);
             }, 1000);
         });
     }
     
     /**
      * Exibe resultados da verificação de duplicidade
      */
     exibirResultadosDuplicidade(resultados) {
         const container = document.getElementById('resultadosDuplicidade');
         if (!container) return;
         
         if (!resultados || resultados.length === 0) {
             container.innerHTML = `
                 <div class="no-duplicates">
                     <i class="fas fa-check-circle"></i>
                     <h5>Nenhuma duplicidade encontrada</h5>
                     <p>Não foram encontradas ocorrências similares.</p>
                 </div>
             `;
         } else {
             const html = `
                 <div class="duplicates-header">
                     <h5><i class="fas fa-exclamation-triangle"></i> Possíveis Duplicidades Encontradas</h5>
                 </div>
                 
                 <div class="duplicates-list">
                     ${resultados.map(item => `
                         <div class="duplicate-item">
                             <div class="duplicate-info">
                                 <strong>Ocorrência #${item.id}</strong>
                                 <span class="similarity-badge">${item.similaridade}% similar</span>
                             </div>
                             
                             <div class="duplicate-details">
                                 <p><strong>Data:</strong> ${new Date(item.data).toLocaleDateString('pt-BR')}</p>
                                 <p><strong>Local:</strong> ${item.local}</p>
                                 <p><strong>Descrição:</strong> ${item.descricao}</p>
                             </div>
                             
                             <div class="duplicate-actions">
                                 <button class="btn-secondary btn-sm" onclick="ocorrenciasManager.verDetalhesOcorrencia('${item.id}')">
                                     <i class="fas fa-eye"></i> Ver Detalhes
                                 </button>
                             </div>
                         </div>
                     `).join('')}
                 </div>
             `;
             
             container.innerHTML = html;
         }
         
         container.style.display = 'block';
     }
     
     /**
      * Aplica filtros na lista de desaparecidos
      */
     aplicarFiltrosDesaparecidos() {
         const nome = document.getElementById('filtroNome')?.value || '';
         const idade = document.getElementById('filtroIdade')?.value || '';
         const status = document.getElementById('filtroStatus')?.value || '';
         
         debugLog('Aplicando filtros:', { nome, idade, status });
         
         // Simular aplicação de filtros
         this.loadDesaparecidos({ nome, idade, status });
     }
     
     /**
      * Ver detalhes de um desaparecido
      */
     verDetalhesDesaparecido(id) {
         debugLog('Visualizando detalhes do desaparecido:', id);
         // Implementar modal de detalhes
         this.showNotification('Funcionalidade de detalhes em desenvolvimento', 'info');
     }
     
     /**
      * Editar dados de um desaparecido
      */
     editarDesaparecido(id) {
         debugLog('Editando desaparecido:', id);
         // Implementar edição
         this.showNotification('Funcionalidade de edição em desenvolvimento', 'info');
     }
     
     /**
      * Ver detalhes de uma ocorrência
      */
     verDetalhesOcorrencia(id) {
         debugLog('Visualizando detalhes da ocorrência:', id);
         // Implementar modal de detalhes
         this.showNotification('Funcionalidade de detalhes em desenvolvimento', 'info');
     }
 }

 // Criar instância global do gerenciador de ocorrências
 window.ocorrenciasManager = new OcorrenciasManager();

debugLog('Gerenciador de ocorrências inicializado');