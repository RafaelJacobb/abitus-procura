/**
 * Módulo de Pessoas
 * Gerencia todas as funcionalidades relacionadas a pessoas
 */

class PessoasManager {
    constructor() {
        this.isInitialized = false;
        this.currentTab = 'busca-pessoas';
        this.pessoasCache = new Map();
        this.currentFilters = {};
        this.currentPage = 0;
        this.pageSize = APP_CONFIG.PAGINATION.DEFAULT_PAGE_SIZE;
        this.ultimosResultados = [];
        this.ultimaBusca = null;
        this.init();
    }

    /**
     * Inicializa o gerenciador de pessoas
     */
    init() {
        debugLog('Inicializando gerenciador de pessoas');
        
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
        debugLog('Event listeners de pessoas configurados');
    }

    /**
     * Carrega dados iniciais quando a página é acessada
     */
    async loadInitialData() {
        debugLog('Carregando dados iniciais de pessoas');
        
        try {
            // Configurar interface baseada na tab ativa
            this.setupCurrentTab();
            
        } catch (error) {
            errorLog('Erro ao carregar dados iniciais de pessoas', error);
        }
    }

    /**
     * Configura a interface da tab atual
     */
    setupCurrentTab() {
        const activeTab = document.querySelector('#pessoasPage .tab-btn.active');
        if (activeTab) {
            this.currentTab = activeTab.getAttribute('data-tab');
        }
        
        switch (this.currentTab) {
            case 'busca-pessoas':
                this.setupBuscaPessoas();
                break;
            case 'filtros-pessoas':
                this.setupFiltrosPessoas();
                break;
            case 'estatisticas-pessoas':
                this.setupEstatisticasPessoas();
                break;
        }
    }

    /**
     * Configura a seção de busca de pessoas
     */
    setupBuscaPessoas() {
        debugLog('Configurando busca de pessoas');
        
        const container = document.getElementById('busca-pessoas');
        if (!container) return;
        
        container.innerHTML = `
            <div class="busca-pessoas-content">
                <h3><i class="fas fa-search"></i> Buscar Pessoas</h3>
                <p class="section-description">Busque informações de pessoas no sistema.</p>
                
                <div class="search-form">
                    <div class="search-row">
                        <div class="form-group">
                            <label for="pessoaId">ID da Pessoa:</label>
                            <input type="text" id="pessoaId" placeholder="Digite o ID da pessoa">
                        </div>
                        <button class="btn-primary" id="btnBuscarPorId">
                            <i class="fas fa-search"></i> Buscar por ID
                        </button>
                    </div>
                    
                    <div class="search-divider">
                        <span>OU</span>
                    </div>
                    
                    <div class="search-row">
                        <div class="form-group flex-grow">
                            <label for="termoBusca">Busca Geral:</label>
                            <input type="text" id="termoBusca" placeholder="Digite nome, CPF ou outros dados">
                        </div>
                        <div class="form-group">
                            <label for="tipoBusca">Tipo:</label>
                            <select id="tipoBusca">
                                <option value="aberto">Pessoas em Aberto</option>
                                <option value="dinamico">Busca Dinâmica</option>
                            </select>
                        </div>
                        <button class="btn-primary" id="btnBuscarGeral">
                            <i class="fas fa-search"></i> Buscar
                        </button>
                    </div>
                </div>
                
                <div id="resultadosBusca" class="resultados-container" style="display: none;">
                    <!-- Resultados serão inseridos aqui -->
                </div>
            </div>
        `;
        
        // Configurar event listeners
        const btnBuscarPorId = container.querySelector('#btnBuscarPorId');
        const btnBuscarGeral = container.querySelector('#btnBuscarGeral');
        const inputPessoaId = container.querySelector('#pessoaId');
        const inputTermoBusca = container.querySelector('#termoBusca');
        
        if (btnBuscarPorId) {
            btnBuscarPorId.addEventListener('click', () => this.buscarPorId());
        }
        
        if (btnBuscarGeral) {
            btnBuscarGeral.addEventListener('click', () => this.buscarGeral());
        }
        
        // Enter para buscar
        if (inputPessoaId) {
            inputPessoaId.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.buscarPorId();
            });
        }
        
        if (inputTermoBusca) {
            inputTermoBusca.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.buscarGeral();
            });
        }
    }

    /**
     * Configura a seção de filtros avançados
     */
    setupFiltrosPessoas() {
        debugLog('Configurando filtros de pessoas');
        
        const container = document.getElementById('filtros-pessoas');
        if (!container) return;
        
        container.innerHTML = `
            <div class="filtros-pessoas-content">
                <h3><i class="fas fa-filter"></i> Filtros Avançados</h3>
                <p class="section-description">Use filtros avançados para buscar pessoas específicas.</p>
                
                <form id="filtrosForm" class="filtros-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label for="filtroNome">Nome:</label>
                            <input type="text" id="filtroNome" name="nome" placeholder="Nome da pessoa">
                        </div>
                        
                        <div class="form-group">
                            <label for="filtroCpf">CPF:</label>
                            <input type="text" id="filtroCpf" name="cpf" placeholder="000.000.000-00">
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="filtroIdade">Idade:</label>
                            <input type="number" id="filtroIdade" name="idade" placeholder="Idade" min="0" max="120">
                        </div>
                        
                        <div class="form-group">
                            <label for="filtroSexo">Sexo:</label>
                            <select id="filtroSexo" name="sexo">
                                <option value="">Todos</option>
                                <option value="M">Masculino</option>
                                <option value="F">Feminino</option>
                            </select>
                        </div>
                    </div>
                    
                    <div class="form-row">
                        <div class="form-group">
                            <label for="filtroDataInicio">Data Início:</label>
                            <input type="date" id="filtroDataInicio" name="dataInicio">
                        </div>
                        
                        <div class="form-group">
                            <label for="filtroDataFim">Data Fim:</label>
                            <input type="date" id="filtroDataFim" name="dataFim">
                        </div>
                    </div>
                    
                    <div class="form-actions">
                        <button type="button" class="btn-secondary" id="btnLimparFiltros">
                            <i class="fas fa-eraser"></i> Limpar Filtros
                        </button>
                        <button type="submit" class="btn-primary">
                            <i class="fas fa-search"></i> Aplicar Filtros
                        </button>
                    </div>
                </form>
                
                <div id="resultadosFiltros" class="resultados-container" style="display: none;">
                    <!-- Resultados filtrados serão inseridos aqui -->
                </div>
            </div>
        `;
        
        // Configurar event listeners
        const form = container.querySelector('#filtrosForm');
        const btnLimpar = container.querySelector('#btnLimparFiltros');
        
        if (form) {
            form.addEventListener('submit', (e) => this.aplicarFiltros(e));
        }
        
        if (btnLimpar) {
            btnLimpar.addEventListener('click', () => this.limparFiltros());
        }
    }

    /**
     * Configura a seção de estatísticas
     */
    async setupEstatisticasPessoas() {
        debugLog('Configurando estatísticas de pessoas');
        
        const container = document.getElementById('estatisticas-pessoas');
        if (!container) return;
        
        container.innerHTML = `
            <div class="estatisticas-pessoas-content">
                <h3><i class="fas fa-chart-bar"></i> Estatísticas</h3>
                <p class="section-description">Visualize estatísticas sobre pessoas no sistema.</p>
                
                <div class="estatisticas-actions">
                    <button class="btn-primary" id="btnCarregarEstatisticas">
                        <i class="fas fa-sync-alt"></i> Carregar Estatísticas
                    </button>
                </div>
                
                <div id="estatisticasContainer" class="estatisticas-container">
                    <div class="loading-message">
                        <i class="fas fa-spinner fa-spin"></i> Carregando estatísticas...
                    </div>
                </div>
            </div>
        `;
        
        // Configurar event listener
        const btnCarregar = container.querySelector('#btnCarregarEstatisticas');
        if (btnCarregar) {
            btnCarregar.addEventListener('click', () => this.carregarEstatisticas());
        }
        
        // Carregar estatísticas automaticamente
        await this.carregarEstatisticas();
    }

    /**
     * Busca pessoa por ID
     */
    async buscarPorId() {
        const input = document.getElementById('pessoaId');
        const id = input?.value?.trim();
        
        if (!id) {
            this.showErrorMessage('Por favor, informe o ID da pessoa.');
            return;
        }
        
        try {
            debugLog(`Buscando pessoa por ID: ${id}`);
            
            this.showLoading('btnBuscarPorId', true);
            
            const pessoa = await apiService.getPessoaById(id);
            
            if (pessoa) {
                this.ultimosResultados = [pessoa];
                this.ultimaBusca = { tipo: 'id', termo: id };
                this.exibirResultadoUnico(pessoa, 'resultadosBusca');
            } else {
                this.ultimosResultados = [];
                this.ultimaBusca = null;
                this.showErrorMessage('Pessoa não encontrada.');
            }
            
        } catch (error) {
            errorLog('Erro ao buscar pessoa por ID', error);
            this.showErrorMessage(error.message || 'Erro ao buscar pessoa.');
        } finally {
            this.showLoading('btnBuscarPorId', false);
        }
    }

    /**
     * Busca geral de pessoas
     */
    async buscarGeral() {
        const inputTermo = document.getElementById('termoBusca');
        const selectTipo = document.getElementById('tipoBusca');
        
        const termo = inputTermo?.value?.trim();
        const tipo = selectTipo?.value || 'aberto';
        
        if (!termo) {
            this.showErrorMessage('Por favor, informe um termo de busca.');
            return;
        }
        
        try {
            debugLog(`Buscando pessoas: ${termo} (tipo: ${tipo})`);
            
            this.showLoading('btnBuscarGeral', true);
            
            let resultados;
            const params = { q: termo, page: 0, size: this.pageSize };
            
            if (tipo === 'dinamico') {
                resultados = await apiService.getPessoasDinamico(params);
            } else {
                resultados = await apiService.getPessoasAberto(params);
            }
            
            this.ultimosResultados = resultados.content || resultados;
            this.ultimaBusca = { tipo: 'geral', termo: termo };
            this.exibirResultadosLista(resultados, 'resultadosBusca');
            
        } catch (error) {
            errorLog('Erro na busca geral', error);
            this.showErrorMessage(error.message || 'Erro na busca.');
        } finally {
            this.showLoading('btnBuscarGeral', false);
        }
    }

    /**
     * Aplica filtros avançados
     * @param {Event} event - Evento do formulário
     */
    async aplicarFiltros(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const filtros = {};
        
        // Coletar filtros não vazios
        for (const [key, value] of formData.entries()) {
            if (value.trim()) {
                filtros[key] = value.trim();
            }
        }
        
        // Validar CPF se fornecido
        if (filtros.cpf && !this.validarCPF(filtros.cpf)) {
            this.showErrorMessage('CPF inválido');
            return;
        }
        
        if (Object.keys(filtros).length === 0) {
            this.showErrorMessage('Por favor, informe pelo menos um filtro.');
            return;
        }
        
        try {
            debugLog('Aplicando filtros', filtros);
            
            this.showLoading('filtrosForm', true);
            
            const params = { ...filtros, page: 0, size: this.pageSize };
            const resultados = await apiService.getPessoasAbertoFiltro(params);
            
            this.currentFilters = filtros;
            this.ultimosResultados = resultados.content || resultados;
            this.ultimaBusca = { tipo: 'filtros', filtros: filtros };
            this.exibirResultadosLista(resultados, 'resultadosFiltros');
            
        } catch (error) {
            errorLog('Erro ao aplicar filtros', error);
            this.showErrorMessage(error.message || 'Erro ao aplicar filtros.');
        } finally {
            this.showLoading('filtrosForm', false);
        }
    }

    /**
     * Valida CPF
     * @param {string} cpf - CPF para validar
     * @returns {boolean} - True se válido
     */
    validarCPF(cpf) {
        // Remove caracteres não numéricos
        cpf = cpf.replace(/[^\d]/g, '');
        
        // Verifica se tem 11 dígitos
        if (cpf.length !== 11) {
            return false;
        }
        
        // Verifica se todos os dígitos são iguais
        if (/^(\d)\1{10}$/.test(cpf)) {
            return false;
        }
        
        // Validação do primeiro dígito verificador
        let soma = 0;
        for (let i = 0; i < 9; i++) {
            soma += parseInt(cpf.charAt(i)) * (10 - i);
        }
        let resto = 11 - (soma % 11);
        let digitoVerificador1 = resto < 2 ? 0 : resto;
        
        if (parseInt(cpf.charAt(9)) !== digitoVerificador1) {
            return false;
        }
        
        // Validação do segundo dígito verificador
        soma = 0;
        for (let i = 0; i < 10; i++) {
            soma += parseInt(cpf.charAt(i)) * (11 - i);
        }
        resto = 11 - (soma % 11);
        let digitoVerificador2 = resto < 2 ? 0 : resto;
        
        return parseInt(cpf.charAt(10)) === digitoVerificador2;
    }

    /**
     * Formata CPF para exibição
     * @param {string} cpf - CPF para formatar
     * @returns {string} - CPF formatado
     */
    formatarCPF(cpf) {
        if (!cpf) return '';
        
        // Remove caracteres não numéricos
        cpf = cpf.replace(/[^\d]/g, '');
        
        // Aplica máscara
        if (cpf.length <= 11) {
            cpf = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
        }
        
        return cpf;
    }

    /**
     * Limpa os filtros
     */
    limparFiltros() {
        const form = document.getElementById('filtrosForm');
        if (form) {
            form.reset();
        }
        
        const resultados = document.getElementById('resultadosFiltros');
        if (resultados) {
            resultados.style.display = 'none';
        }
        
        this.currentFilters = {};
        debugLog('Filtros limpos');
    }

    /**
     * Carrega estatísticas
     */
    async carregarEstatisticas() {
        const container = document.getElementById('estatisticasContainer');
        if (!container) return;
        
        try {
            debugLog('Carregando estatísticas');
            
            const estatisticas = await apiService.getPessoasEstatistico();
            
            this.exibirEstatisticas(estatisticas);
            
        } catch (error) {
            errorLog('Erro ao carregar estatísticas', error);
            
            container.innerHTML = `
                <div class="error-message">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Erro ao carregar estatísticas: ${error.message}</p>
                    <button class="btn-secondary" onclick="window.pessoasManager.carregarEstatisticas()">
                        <i class="fas fa-retry"></i> Tentar Novamente
                    </button>
                </div>
            `;
        }
    }

    /**
     * Exibe um resultado único
     * @param {Object} pessoa - Dados da pessoa
     * @param {string} containerId - ID do container
     */
    exibirResultadoUnico(pessoa, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        const pessoaHtml = this.gerarHtmlPessoa(pessoa);
        
        container.innerHTML = `
            <div class="resultado-unico">
                <h4><i class="fas fa-user"></i> Resultado da Busca</h4>
                ${pessoaHtml}
            </div>
        `;
        
        container.style.display = 'block';
    }

    /**
     * Exibe lista de resultados
     * @param {Object} resultados - Dados dos resultados
     * @param {string} containerId - ID do container
     */
    exibirResultadosLista(resultados, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;
        
        if (!resultados || !resultados.content || resultados.content.length === 0) {
            container.innerHTML = `
                <div class="empty-message">
                    <i class="fas fa-search"></i>
                    <p>Nenhuma pessoa encontrada com os critérios informados.</p>
                </div>
            `;
            container.style.display = 'block';
            return;
        }
        
        const pessoasHtml = resultados.content.map(pessoa => this.gerarHtmlPessoa(pessoa)).join('');
        
        container.innerHTML = `
            <div class="resultados-lista">
                <div class="resultados-header">
                    <h4><i class="fas fa-list"></i> Resultados da Busca</h4>
                    <span class="resultados-count">${resultados.totalElements || resultados.content.length} pessoa(s) encontrada(s)</span>
                </div>
                <div class="pessoas-grid">
                    ${pessoasHtml}
                </div>
                ${this.gerarPaginacao(resultados)}
            </div>
        `;
        
        container.style.display = 'block';
    }

    /**
     * Gera HTML para uma pessoa
     * @param {Object} pessoa - Dados da pessoa
     * @returns {string} - HTML da pessoa
     */
    gerarHtmlPessoa(pessoa) {
        return `
            <div class="pessoa-card">
                <div class="pessoa-header">
                    <h5>${pessoa.nome || 'Nome não informado'}</h5>
                    ${pessoa.id ? `<span class="pessoa-id">ID: ${pessoa.id}</span>` : ''}
                </div>
                <div class="pessoa-info">
                    ${pessoa.cpf ? `<p><strong>CPF:</strong> ${pessoa.cpf}</p>` : ''}
                    ${pessoa.idade ? `<p><strong>Idade:</strong> ${pessoa.idade} anos</p>` : ''}
                    ${pessoa.sexo ? `<p><strong>Sexo:</strong> ${pessoa.sexo === 'M' ? 'Masculino' : 'Feminino'}</p>` : ''}
                    ${pessoa.endereco ? `<p><strong>Endereço:</strong> ${pessoa.endereco}</p>` : ''}
                    ${pessoa.telefone ? `<p><strong>Telefone:</strong> ${pessoa.telefone}</p>` : ''}
                </div>
                <div class="pessoa-actions">
                    <button class="btn-secondary btn-sm" onclick="window.pessoasManager.verDetalhes('${pessoa.id}')">
                        <i class="fas fa-eye"></i> Ver Detalhes
                    </button>
                </div>
            </div>
        `;
    }

    /**
     * Gera HTML de paginação
     * @param {Object} resultados - Dados dos resultados
     * @returns {string} - HTML da paginação
     */
    gerarPaginacao(resultados) {
        if (!resultados.totalPages || resultados.totalPages <= 1) {
            return '';
        }
        
        const currentPage = resultados.number || 0;
        const totalPages = resultados.totalPages;
        const totalElements = resultados.totalElements || 0;
        const size = resultados.size || 10;
        
        // Calcular range de páginas a mostrar
        const maxPagesToShow = 5;
        let startPage = Math.max(0, currentPage - Math.floor(maxPagesToShow / 2));
        let endPage = Math.min(totalPages - 1, startPage + maxPagesToShow - 1);
        
        // Ajustar se não há páginas suficientes no final
        if (endPage - startPage + 1 < maxPagesToShow) {
            startPage = Math.max(0, endPage - maxPagesToShow + 1);
        }
        
        let paginationHtml = `
            <div class="pagination-container">
                <div class="pagination-info">
                    Mostrando ${(currentPage * size) + 1} a ${Math.min((currentPage + 1) * size, totalElements)} de ${totalElements} resultados
                </div>
                <div class="pagination-controls">
        `;
        
        // Botão Primeira Página
        if (currentPage > 0) {
            paginationHtml += `
                <button class="pagination-btn" onclick="window.pessoasManager.irParaPagina(0)" title="Primeira página">
                    <i class="fas fa-angle-double-left"></i>
                </button>
            `;
        }
        
        // Botão Página Anterior
        if (currentPage > 0) {
            paginationHtml += `
                <button class="pagination-btn" onclick="window.pessoasManager.irParaPagina(${currentPage - 1})" title="Página anterior">
                    <i class="fas fa-angle-left"></i>
                </button>
            `;
        }
        
        // Números das páginas
        for (let i = startPage; i <= endPage; i++) {
            const isActive = i === currentPage ? 'active' : '';
            paginationHtml += `
                <button class="pagination-btn ${isActive}" onclick="window.pessoasManager.irParaPagina(${i})">
                    ${i + 1}
                </button>
            `;
        }
        
        // Botão Próxima Página
        if (currentPage < totalPages - 1) {
            paginationHtml += `
                <button class="pagination-btn" onclick="window.pessoasManager.irParaPagina(${currentPage + 1})" title="Próxima página">
                    <i class="fas fa-angle-right"></i>
                </button>
            `;
        }
        
        // Botão Última Página
        if (currentPage < totalPages - 1) {
            paginationHtml += `
                <button class="pagination-btn" onclick="window.pessoasManager.irParaPagina(${totalPages - 1})" title="Última página">
                    <i class="fas fa-angle-double-right"></i>
                </button>
            `;
        }
        
        paginationHtml += `
                </div>
            </div>
        `;
        
        return paginationHtml;
    }
    
    /**
     * Navega para uma página específica
     * @param {number} page - Número da página (0-indexed)
     */
    async irParaPagina(page) {
        try {
            debugLog(`Navegando para página: ${page + 1}`);
            
            // Atualizar filtros com nova página
            this.currentFilters = {
                ...this.currentFilters,
                page: page,
                size: this.currentFilters.size || 10
            };
            
            // Recarregar resultados com nova página
            await this.aplicarFiltros();
            
        } catch (error) {
            errorLog('Erro ao navegar para página', error);
            this.showErrorMessage('Erro ao carregar página.');
        }
    }
    
    /**
     * Altera o tamanho da página
     * @param {number} size - Novo tamanho da página
     */
    async alterarTamanhoPagina(size) {
        try {
            debugLog(`Alterando tamanho da página para: ${size}`);
            
            // Resetar para primeira página com novo tamanho
            this.currentFilters = {
                ...this.currentFilters,
                page: 0,
                size: size
            };
            
            // Recarregar resultados
            await this.aplicarFiltros();
            
        } catch (error) {
            errorLog('Erro ao alterar tamanho da página', error);
            this.showErrorMessage('Erro ao alterar tamanho da página.');
        }
    }

    /**
     * Exibe estatísticas
     * @param {Object} estatisticas - Dados estatísticos
     */
    exibirEstatisticas(estatisticas) {
        const container = document.getElementById('estatisticasContainer');
        if (!container) return;
        
        // Adaptar baseado na estrutura real dos dados
        const stats = Array.isArray(estatisticas) ? estatisticas : [estatisticas];
        
        const statsHtml = stats.map(stat => `
            <div class="stat-card">
                <div class="stat-icon">
                    <i class="fas fa-chart-bar"></i>
                </div>
                <div class="stat-content">
                    <h4>${stat.titulo || 'Estatística'}</h4>
                    <p class="stat-value">${stat.valor || stat.total || 'N/A'}</p>
                    <p class="stat-description">${stat.descricao || ''}</p>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = `
            <div class="estatisticas-grid">
                ${statsHtml}
            </div>
        `;
    }

    /**
     * Ver detalhes de uma pessoa
     * @param {string} id - ID da pessoa
     */
    async verDetalhes(id) {
        try {
            debugLog(`Carregando detalhes da pessoa: ${id}`);
            
            const pessoa = await apiService.getPessoaById(id);
            
            if (!pessoa) {
                this.showErrorMessage('Pessoa não encontrada');
                return;
            }
            
            this.mostrarModalDetalhes(pessoa);
            
        } catch (error) {
            errorLog('Erro ao carregar detalhes', error);
            this.showErrorMessage('Erro ao carregar detalhes da pessoa.');
        }
    }

    /**
     * Mostra modal com detalhes da pessoa
     * @param {Object} pessoa - Dados da pessoa
     */
    mostrarModalDetalhes(pessoa) {
        // Remover modal existente se houver
        const modalExistente = document.getElementById('modalDetalhesPessoa');
        if (modalExistente) {
            modalExistente.remove();
        }

        // Criar modal
        const modal = document.createElement('div');
        modal.id = 'modalDetalhesPessoa';
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content modal-large">
                <div class="modal-header">
                    <h3><i class="fas fa-user"></i> Detalhes da Pessoa</h3>
                    <button class="btn-close" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="pessoa-detalhes">
                        <div class="pessoa-info-grid">
                            <div class="info-section">
                                <h4><i class="fas fa-id-card"></i> Dados Pessoais</h4>
                                <div class="info-item">
                                    <label>Nome:</label>
                                    <span>${pessoa.nome || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>CPF:</label>
                                    <span>${pessoa.cpf || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>Data de Nascimento:</label>
                                    <span>${pessoa.dataNascimento || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>Sexo:</label>
                                    <span>${pessoa.sexo || 'Não informado'}</span>
                                </div>
                            </div>
                            
                            <div class="info-section">
                                <h4><i class="fas fa-phone"></i> Contato</h4>
                                <div class="info-item">
                                    <label>Telefone:</label>
                                    <span>${pessoa.telefone || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>Email:</label>
                                    <span>${pessoa.email || 'Não informado'}</span>
                                </div>
                            </div>
                            
                            <div class="info-section">
                                <h4><i class="fas fa-map-marker-alt"></i> Endereço</h4>
                                <div class="info-item">
                                    <label>Logradouro:</label>
                                    <span>${pessoa.endereco?.logradouro || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>Cidade:</label>
                                    <span>${pessoa.endereco?.cidade || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>Estado:</label>
                                    <span>${pessoa.endereco?.estado || 'Não informado'}</span>
                                </div>
                                <div class="info-item">
                                    <label>CEP:</label>
                                    <span>${pessoa.endereco?.cep || 'Não informado'}</span>
                                </div>
                            </div>
                            
                            ${pessoa.status ? `
                            <div class="info-section">
                                <h4><i class="fas fa-info-circle"></i> Status</h4>
                                <div class="info-item">
                                    <label>Situação:</label>
                                    <span class="status-badge status-${pessoa.status.toLowerCase()}">
                                        ${pessoa.status}
                                    </span>
                                </div>
                                ${pessoa.dataDesaparecimento ? `
                                <div class="info-item">
                                    <label>Data do Desaparecimento:</label>
                                    <span>${pessoa.dataDesaparecimento}</span>
                                </div>
                                ` : ''}
                                ${pessoa.localDesaparecimento ? `
                                <div class="info-item">
                                    <label>Local do Desaparecimento:</label>
                                    <span>${pessoa.localDesaparecimento}</span>
                                </div>
                                ` : ''}
                            </div>
                            ` : ''}
                        </div>
                        
                        ${pessoa.observacoes ? `
                        <div class="info-section full-width">
                            <h4><i class="fas fa-sticky-note"></i> Observações</h4>
                            <div class="observacoes-text">
                                ${pessoa.observacoes}
                            </div>
                        </div>
                        ` : ''}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-times"></i> Fechar
                    </button>
                    <button class="btn btn-primary" onclick="window.pessoasManager.editarPessoa(${pessoa.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                </div>
            </div>
        `;

        // Adicionar modal ao DOM
        document.body.appendChild(modal);

        // Fechar modal ao clicar no overlay
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Fechar modal com ESC
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }

    /**
     * Edita uma pessoa
     * @param {number} id - ID da pessoa
     */
    editarPessoa(id) {
        debugLog('Editando pessoa:', id);
        // Fechar modal de detalhes
        const modal = document.getElementById('modalDetalhesPessoa');
        if (modal) {
            modal.remove();
        }
        
        this.showInfoMessage('Funcionalidade de edição será implementada em breve');
        // TODO: Implementar formulário de edição
    }

    /**
     * Mostra/oculta loading
     * @param {string} elementId - ID do elemento
     * @param {boolean} show - Se deve mostrar loading
     */
    showLoading(elementId, show) {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        if (element.tagName === 'BUTTON') {
            element.disabled = show;
            if (show) {
                element.dataset.originalText = element.innerHTML;
                element.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Carregando...';
            } else {
                element.innerHTML = element.dataset.originalText || element.innerHTML;
            }
        }
    }

    /**
     * Mostra mensagem de erro
     * @param {string} message - Mensagem de erro
     */
    showErrorMessage(message) {
        errorLog('Erro:', message);
        if (window.showNotification) {
            window.showNotification(message, 'error');
        }
    }

    /**
     * Mostra mensagem de sucesso
     * @param {string} message - Mensagem de sucesso
     */
    showSuccessMessage(message) {
        debugLog('Sucesso:', message);
        if (window.showNotification) {
            window.showNotification(message, 'success');
        }
    }

    /**
     * Mostra mensagem de informação
     * @param {string} message - Mensagem de informação
     */
    showInfoMessage(message) {
        debugLog('Info:', message);
        if (window.showNotification) {
            window.showNotification(message, 'info');
        }
    }

    /**
     * Exporta resultados em formato CSV
     * @param {Array} dados - Dados para exportar
     * @param {string} nomeArquivo - Nome do arquivo
     */
    exportarCSV(dados, nomeArquivo = 'pessoas') {
        try {
            if (!dados || dados.length === 0) {
                this.showErrorMessage('Não há dados para exportar');
                return;
            }

            // Cabeçalhos do CSV
            const headers = [
                'ID', 'Nome', 'CPF', 'Data Nascimento', 'Sexo', 
                'Telefone', 'Email', 'Logradouro', 'Cidade', 
                'Estado', 'CEP', 'Status', 'Data Desaparecimento', 
                'Local Desaparecimento'
            ];

            // Converter dados para CSV
            const csvContent = [headers.join(',')];
            
            dados.forEach(pessoa => {
                const row = [
                    pessoa.id || '',
                    `"${pessoa.nome || ''}"`,
                    pessoa.cpf || '',
                    pessoa.dataNascimento || '',
                    pessoa.sexo || '',
                    pessoa.telefone || '',
                    pessoa.email || '',
                    `"${pessoa.endereco?.logradouro || ''}"`,
                    `"${pessoa.endereco?.cidade || ''}"`,
                    `"${pessoa.endereco?.estado || ''}"`,
                    pessoa.endereco?.cep || '',
                    pessoa.status || '',
                    pessoa.dataDesaparecimento || '',
                    `"${pessoa.localDesaparecimento || ''}"`
                ];
                csvContent.push(row.join(','));
            });

            // Criar e baixar arquivo
            const blob = new Blob([csvContent.join('\n')], { type: 'text/csv;charset=utf-8;' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.setAttribute('href', url);
            link.setAttribute('download', `${nomeArquivo}_${new Date().toISOString().split('T')[0]}.csv`);
            link.style.visibility = 'hidden';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.showSuccessMessage(`Arquivo CSV exportado com sucesso! (${dados.length} registros)`);
            
        } catch (error) {
            errorLog('Erro ao exportar CSV:', error);
            this.showErrorMessage('Erro ao exportar arquivo CSV');
        }
    }

    /**
     * Exporta resultados em formato JSON
     * @param {Array} dados - Dados para exportar
     * @param {string} nomeArquivo - Nome do arquivo
     */
    exportarJSON(dados, nomeArquivo = 'pessoas') {
        try {
            if (!dados || dados.length === 0) {
                this.showErrorMessage('Não há dados para exportar');
                return;
            }

            // Criar estrutura JSON
            const jsonData = {
                exportedAt: new Date().toISOString(),
                totalRecords: dados.length,
                data: dados
            };

            // Criar e baixar arquivo
            const blob = new Blob([JSON.stringify(jsonData, null, 2)], { type: 'application/json' });
            const link = document.createElement('a');
            const url = URL.createObjectURL(blob);
            
            link.setAttribute('href', url);
            link.setAttribute('download', `${nomeArquivo}_${new Date().toISOString().split('T')[0]}.json`);
            link.style.visibility = 'hidden';
            
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            this.showSuccessMessage(`Arquivo JSON exportado com sucesso! (${dados.length} registros)`);
            
        } catch (error) {
            errorLog('Erro ao exportar JSON:', error);
            this.showErrorMessage('Erro ao exportar arquivo JSON');
        }
    }

    /**
     * Exporta resultados atuais
     * @param {string} formato - Formato de exportação ('csv' ou 'json')
     */
    async exportarResultados(formato = 'csv') {
        try {
            debugLog('Exportando resultados em formato:', formato);
            
            // Verificar se há resultados para exportar
            if (!this.ultimosResultados || this.ultimosResultados.length === 0) {
                this.showErrorMessage('Não há resultados para exportar. Execute uma busca primeiro.');
                return;
            }

            // Determinar nome do arquivo baseado no tipo de busca
            let nomeArquivo = 'pessoas';
            if (this.ultimaBusca) {
                if (this.ultimaBusca.tipo === 'id') {
                    nomeArquivo = `pessoa_${this.ultimaBusca.termo}`;
                } else if (this.ultimaBusca.tipo === 'filtros') {
                    nomeArquivo = 'pessoas_filtradas';
                } else {
                    nomeArquivo = `pessoas_busca_${this.ultimaBusca.termo.replace(/[^a-zA-Z0-9]/g, '_')}`;
                }
            }

            // Exportar no formato solicitado
            if (formato === 'csv') {
                this.exportarCSV(this.ultimosResultados, nomeArquivo);
            } else if (formato === 'json') {
                this.exportarJSON(this.ultimosResultados, nomeArquivo);
            } else {
                this.showErrorMessage('Formato de exportação não suportado');
            }
            
        } catch (error) {
            errorLog('Erro ao exportar resultados:', error);
            this.showErrorMessage('Erro ao exportar resultados');
        }
    }

    /**
     * Mostra modal de opções de exportação
     */
    mostrarModalExportacao() {
        if (!this.ultimosResultados || this.ultimosResultados.length === 0) {
            this.showErrorMessage('Não há resultados para exportar. Execute uma busca primeiro.');
            return;
        }

        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.id = 'modalExportacao';
        modal.innerHTML = `
            <div class="modal-content modal-small">
                <div class="modal-header">
                    <h3><i class="fas fa-download"></i> Exportar Resultados</h3>
                    <button class="btn-close" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <div class="export-info">
                        <p><strong>Total de registros:</strong> ${this.ultimosResultados.length}</p>
                        <p>Escolha o formato de exportação:</p>
                    </div>
                    <div class="export-options">
                        <button class="btn btn-primary export-btn" onclick="window.pessoasManager.exportarResultados('csv'); this.closest('.modal-overlay').remove();">
                            <i class="fas fa-file-csv"></i> Exportar CSV
                            <small>Compatível com Excel</small>
                        </button>
                        <button class="btn btn-secondary export-btn" onclick="window.pessoasManager.exportarResultados('json'); this.closest('.modal-overlay').remove();">
                            <i class="fas fa-file-code"></i> Exportar JSON
                            <small>Formato de dados estruturados</small>
                        </button>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" onclick="this.closest('.modal-overlay').remove()">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        `;

        // Adicionar modal ao DOM
        document.body.appendChild(modal);

        // Fechar modal ao clicar no overlay
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Fechar modal com ESC
        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', handleEscape);
            }
        };
        document.addEventListener('keydown', handleEscape);
    }
}

// Criar instância global do gerenciador de pessoas
window.pessoasManager = new PessoasManager();

debugLog('Gerenciador de pessoas inicializado');