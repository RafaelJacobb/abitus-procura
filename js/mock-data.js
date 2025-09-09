/**
 * Dados simulados para desenvolvimento offline
 * Simula as respostas da API Abitus quando ela estiver indisponível
 */

class MockData {
    constructor() {
        // Dados simulados de usuários
        this.users = [
            {
                id: 1,
                username: 'admin@abitus.com',
                password: '123456',
                name: 'Administrador',
                role: 'admin'
            },
            {
                id: 2,
                username: 'delegado@abitus.com',
                password: '123456',
                name: 'Delegado Silva',
                role: 'delegado'
            }
        ];

        // Dados simulados de ocorrências
        this.ocorrencias = [
            {
                id: 1,
                tipo: 'desaparecimento',
                nome_desaparecido: 'João Silva',
                idade: 25,
                data_desaparecimento: '2024-01-15',
                local_desaparecimento: 'Centro da cidade',
                descricao: 'Pessoa desaparecida após sair do trabalho',
                status: 'em_andamento',
                delegacia: 'DP Central',
                created_at: '2024-01-15T10:30:00Z'
            },
            {
                id: 2,
                tipo: 'furto',
                descricao: 'Furto de celular na praça',
                local: 'Praça da Liberdade',
                data_ocorrencia: '2024-01-20',
                status: 'registrado',
                delegacia: 'DP Norte',
                created_at: '2024-01-20T14:15:00Z'
            }
        ];

        // Dados simulados de pessoas
        this.pessoas = [
            {
                id: 1,
                nome: 'Maria Santos Silva',
                cpf: '123.456.789-09',
                dataNascimento: '1994-03-15',
                sexo: 'Feminino',
                telefone: '(11) 99999-9999',
                email: 'maria.santos@email.com',
                endereco: {
                    logradouro: 'Rua das Flores, 123',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01234-567'
                },
                status: 'Desaparecida',
                dataDesaparecimento: '2024-01-10',
                localDesaparecimento: 'Shopping Center Norte',
                observacoes: 'Saiu de casa pela manhã e não retornou. Estava vestindo blusa azul e calça jeans.',
                created_at: '2024-01-10T08:30:00Z'
            },
            {
                id: 2,
                nome: 'Pedro Oliveira Costa',
                cpf: '987.654.321-00',
                dataNascimento: '1979-07-22',
                sexo: 'Masculino',
                telefone: '(11) 88888-8888',
                email: 'pedro.oliveira@email.com',
                endereco: {
                    logradouro: 'Av. Principal, 456',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '04567-890'
                },
                status: 'Encontrada',
                dataDesaparecimento: '2023-12-05',
                localDesaparecimento: 'Estação de Metrô Sé',
                observacoes: 'Encontrado em hospital após acidente. Família foi notificada.',
                created_at: '2023-12-05T14:20:00Z'
            },
            {
                id: 3,
                nome: 'Ana Carolina Ferreira',
                cpf: '456.789.123-45',
                dataNascimento: '2008-11-30',
                sexo: 'Feminino',
                telefone: '(11) 77777-7777',
                email: 'ana.ferreira@email.com',
                endereco: {
                    logradouro: 'Rua dos Estudantes, 789',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '02345-678'
                },
                status: 'Desaparecida',
                dataDesaparecimento: '2024-01-20',
                localDesaparecimento: 'Escola Estadual Dom Pedro',
                observacoes: 'Menor de idade. Não retornou da escola. Pais muito preocupados.',
                created_at: '2024-01-20T16:45:00Z'
            },
            {
                id: 4,
                nome: 'Carlos Eduardo Santos',
                cpf: '789.123.456-78',
                dataNascimento: '1965-05-18',
                sexo: 'Masculino',
                telefone: '(11) 66666-6666',
                email: 'carlos.santos@email.com',
                endereco: {
                    logradouro: 'Rua das Palmeiras, 321',
                    cidade: 'Guarulhos',
                    estado: 'SP',
                    cep: '07123-456'
                },
                status: 'Desaparecida',
                dataDesaparecimento: '2024-01-18',
                localDesaparecimento: 'Terminal Rodoviário Tietê',
                observacoes: 'Portador de Alzheimer. Família solicita urgência na busca.',
                created_at: '2024-01-18T10:15:00Z'
            },
            {
                id: 5,
                nome: 'Juliana Rodrigues Lima',
                cpf: '321.654.987-12',
                dataNascimento: '1987-09-03',
                sexo: 'Feminino',
                telefone: '(11) 55555-5555',
                email: 'juliana.lima@email.com',
                endereco: {
                    logradouro: 'Av. Paulista, 1000',
                    cidade: 'São Paulo',
                    estado: 'SP',
                    cep: '01310-100'
                },
                status: 'Encontrada',
                dataDesaparecimento: '2024-01-05',
                localDesaparecimento: 'Parque Ibirapuera',
                observacoes: 'Encontrada em clínica de reabilitação. Estava em tratamento voluntário.',
                created_at: '2024-01-05T12:00:00Z'
            }
        ];

        // Dados simulados de motivos
        this.motivos = [
            { id: 1, descricao: 'Desaparecimento voluntário' },
            { id: 2, descricao: 'Sequestro' },
            { id: 3, descricao: 'Acidente' },
            { id: 4, descricao: 'Fuga de menor' }
        ];

        // Dados simulados de delegacias
        this.delegacias = [
            { id: 1, nome: 'DP Central', endereco: 'Centro' },
            { id: 2, nome: 'DP Norte', endereco: 'Zona Norte' },
            { id: 3, nome: 'DP Sul', endereco: 'Zona Sul' }
        ];
    }

    /**
     * Simula login de usuário
     */
    login(credentials) {
        const user = this.users.find(u => 
            u.username === credentials.username && 
            u.password === credentials.password
        );

        if (user) {
            return {
                success: true,
                user: {
                    id: user.id,
                    username: user.username,
                    name: user.name,
                    role: user.role
                },
                token: 'mock-jwt-token-' + Date.now(),
                refreshToken: 'mock-refresh-token-' + Date.now()
            };
        }

        throw new Error('Credenciais inválidas');
    }

    /**
     * Simula refresh do token
     */
    refreshToken() {
        return {
            token: 'mock-jwt-token-' + Date.now(),
            refreshToken: 'mock-refresh-token-' + Date.now()
        };
    }

    /**
     * Simula busca de ocorrências
     */
    getOcorrencias(filters = {}) {
        let result = [...this.ocorrencias];

        // Aplicar filtros se fornecidos
        if (filters.tipo) {
            result = result.filter(o => o.tipo === filters.tipo);
        }
        if (filters.status) {
            result = result.filter(o => o.status === filters.status);
        }
        if (filters.delegacia) {
            result = result.filter(o => o.delegacia === filters.delegacia);
        }

        return {
            data: result,
            total: result.length,
            page: 1,
            limit: 10
        };
    }

    /**
     * Simula criação de ocorrência
     */
    createOcorrencia(data) {
        const newOcorrencia = {
            id: this.ocorrencias.length + 1,
            ...data,
            status: 'registrado',
            created_at: new Date().toISOString()
        };

        this.ocorrencias.push(newOcorrencia);
        return newOcorrencia;
    }

    /**
     * Simula busca de pessoas
     */
    getPessoas(filters = {}) {
        let result = [...this.pessoas];

        // Aplicar filtros se fornecidos
        if (filters.nome) {
            result = result.filter(p => 
                p.nome.toLowerCase().includes(filters.nome.toLowerCase())
            );
        }
        if (filters.cpf) {
            result = result.filter(p => p.cpf === filters.cpf);
        }

        return {
            data: result,
            total: result.length,
            page: 1,
            limit: 10
        };
    }

    /**
     * Simula busca de pessoa por ID
     */
    getPessoaById(id) {
        const pessoa = this.pessoas.find(p => p.id === parseInt(id));
        if (!pessoa) {
            throw new Error('Pessoa não encontrada');
        }
        return pessoa;
    }

    /**
     * Simula busca de pessoas em aberto (desaparecidas)
     */
    getPessoasAberto() {
        const pessoasDesaparecidas = this.pessoas.filter(p => p.status === 'Desaparecida');
        return {
            pessoas: pessoasDesaparecidas,
            total: pessoasDesaparecidas.length
        };
    }

    /**
     * Simula busca de pessoas com filtros específicos
     */
    getPessoasAbertoFiltro(filtros = {}) {
        let result = this.pessoas.filter(p => p.status === 'Desaparecida');

        // Aplicar filtros
        if (filtros.nome) {
            result = result.filter(p => 
                p.nome.toLowerCase().includes(filtros.nome.toLowerCase())
            );
        }
        if (filtros.cpf) {
            result = result.filter(p => p.cpf.replace(/[^\d]/g, '') === filtros.cpf.replace(/[^\d]/g, ''));
        }
        if (filtros.cidade) {
            result = result.filter(p => 
                p.endereco.cidade.toLowerCase().includes(filtros.cidade.toLowerCase())
            );
        }
        if (filtros.status) {
            result = result.filter(p => p.status === filtros.status);
        }

        return {
            pessoas: result,
            total: result.length
        };
    }

    /**
     * Simula busca dinâmica de pessoas
     */
    getPessoasDinamico(termo) {
        if (!termo || termo.length < 2) {
            return {
                pessoas: [],
                total: 0
            };
        }

        const termoLower = termo.toLowerCase();
        const result = this.pessoas.filter(p => 
            p.nome.toLowerCase().includes(termoLower) ||
            p.cpf.includes(termo) ||
            p.endereco.cidade.toLowerCase().includes(termoLower)
        );

        return {
            pessoas: result.slice(0, 10), // Limitar a 10 resultados
            total: result.length
        };
    }

    /**
     * Simula estatísticas de pessoas
     */
    getPessoasEstatisticas() {
        const total = this.pessoas.length;
        const desaparecidas = this.pessoas.filter(p => p.status === 'Desaparecida').length;
        const encontradas = this.pessoas.filter(p => p.status === 'Encontrada').length;
        const menores = this.pessoas.filter(p => {
            const nascimento = new Date(p.dataNascimento);
            const hoje = new Date();
            const idade = hoje.getFullYear() - nascimento.getFullYear();
            return idade < 18;
        }).length;

        // Estatísticas por cidade
        const porCidade = {};
        this.pessoas.forEach(p => {
            const cidade = p.endereco.cidade;
            if (!porCidade[cidade]) {
                porCidade[cidade] = { total: 0, desaparecidas: 0 };
            }
            porCidade[cidade].total++;
            if (p.status === 'Desaparecida') {
                porCidade[cidade].desaparecidas++;
            }
        });

        // Estatísticas por mês (últimos 6 meses)
        const porMes = {};
        const hoje = new Date();
        for (let i = 0; i < 6; i++) {
            const data = new Date(hoje.getFullYear(), hoje.getMonth() - i, 1);
            const chave = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
            porMes[chave] = 0;
        }

        this.pessoas.forEach(p => {
            if (p.dataDesaparecimento) {
                const data = new Date(p.dataDesaparecimento);
                const chave = `${data.getFullYear()}-${String(data.getMonth() + 1).padStart(2, '0')}`;
                if (porMes[chave] !== undefined) {
                    porMes[chave]++;
                }
            }
        });

        return {
            total,
            desaparecidas,
            encontradas,
            menores,
            porCidade: Object.entries(porCidade).map(([cidade, dados]) => ({
                cidade,
                ...dados
            })),
            porMes: Object.entries(porMes).map(([mes, total]) => ({
                mes,
                total
            }))
        };
    }

    /**
     * Simula busca de motivos
     */
    getMotivos() {
        return {
            data: this.motivos,
            total: this.motivos.length
        };
    }

    /**
     * Simula busca de delegacias
     */
    getDelegacias() {
        return {
            data: this.delegacias,
            total: this.delegacias.length
        };
    }

    /**
     * Simula estatísticas
     */
    getEstatisticas() {
        return {
            total_ocorrencias: this.ocorrencias.length,
            ocorrencias_abertas: this.ocorrencias.filter(o => o.status === 'em_andamento').length,
            ocorrencias_fechadas: this.ocorrencias.filter(o => o.status === 'resolvido').length,
            total_pessoas: this.pessoas.length,
            pessoas_ativas: this.pessoas.filter(p => p.status === 'ativo').length
        };
    }
}

// Instância global dos dados simulados
window.mockData = new MockData();

debugLog('Dados simulados carregados para desenvolvimento offline');