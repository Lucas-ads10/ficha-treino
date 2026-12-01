
// ==========================================
// DADOS DE DEMONSTRAÇÃO
// ==========================================

let usuarios = [];

let usuarioSelecionado = null;
let usuarioEmEdicao = null;
let treinoSelecionado = null;
let exercicioEditandoId = null;
let treinoEditandoId = null;
let usuarioPagamentoAtual = null;

// ==========================================
// PADRONIZAÇÃO DE TEXTOS
// ==========================================

function normalizarNome(texto) {
    texto = texto.trim().toLocaleLowerCase("pt-BR");

    return texto.charAt(0).toLocaleUpperCase("pt-BR") + texto.slice(1);
}

function normalizarEmail(email) {
    return email.trim().toLowerCase();
}


// ==========================================
// ELEMENTOS PRINCIPAIS
// ==========================================

const tituloPagina = document.getElementById("tituloPagina");
const descricaoPagina = document.getElementById("descricaoPagina");

const totalUsuarios = document.getElementById("totalUsuarios");
const totalFichas = document.getElementById("totalFichas");
const totalExercicios = document.getElementById("totalExercicios");


// ==========================================
// NAVEGAÇÃO
// ==========================================

const menuItens = document.querySelectorAll(".menu-item");

function navegar(tela) {

    document.querySelectorAll(".view").forEach(view => {
        view.hidden = true;
    });

    menuItens.forEach(item => {
        item.classList.remove("ativo");
    });

    const telas = {
        dashboard: {
            elemento: "viewDashboard",
            titulo: "Dashboard",
            descricao: "Bem-vindo ao painel administrativo."
        },
        usuarios: {
            elemento: "viewUsuarios",
            titulo: "Usuários",
            descricao: "Gerencie as pessoas cadastradas."
        },
        fichas: {
            elemento: "viewFichas",
            titulo: "Fichas de treino",
            descricao: "Gerencie as fichas de seus usuários."
        },
        pagamentos: {
            elemento: "viewPagamentos",
            titulo: "Pagamentos",
            descricao: "Acompanhe as mensalidades e os pagamentos dos clientes."
        },
        perfil: {
            elemento: "viewPerfil",
            titulo: "Perfil do usuário",
            descricao: "Gerencie os dados e treinos desta pessoa."
        },
        exercicios: {
            elemento: "viewExercicios",
            titulo: "Gerenciar exercícios",
            descricao: "Adicione e organize os exercícios deste treino."
        }
    };

    const configuracao = telas[tela];

    if (!configuracao) return;

    document.getElementById(configuracao.elemento).hidden = false;

    tituloPagina.textContent = configuracao.titulo;
    descricaoPagina.textContent = configuracao.descricao;

    const itemMenu = document.querySelector(
        `.menu-item[data-view="${tela}"]`
    );

    if (itemMenu) {
        itemMenu.classList.add("ativo");
    }

    if (tela === "dashboard") {
        mostrarUsuarios("listaUsuariosDashboard");
    }

    if (tela === "usuarios") {
        mostrarUsuarios("listaUsuariosCompleta");
    }

    if (tela === "fichas") {
        mostrarUsuariosFichas();
    }

}


// ==========================================
// CLIQUES NO MENU
// ==========================================

menuItens.forEach(item => {

    item.addEventListener("click", event => {

        event.preventDefault();

        navegar(item.dataset.view);

    });

});


// ==========================================
// FILTRAR USUÁRIOS
// ==========================================

function filtrarUsuarios(campoId) {

    const campo = document.getElementById(campoId);

    if (!campo) {
        return usuarios;
    }

    const pesquisa = campo.value.trim().toLocaleLowerCase("pt-BR");

    return usuarios.filter(usuario =>
        usuario.nome.toLocaleLowerCase("pt-BR").includes(pesquisa)
    );

}


// ==========================================
// MOSTRAR USUÁRIOS
// ==========================================




function mostrarUsuarios(elementoId) {

    const lista = document.getElementById(elementoId);

    lista.innerHTML = "";

    const campoPesquisa = elementoId === "listaUsuariosDashboard"
        ? "pesquisaDashboard"
        : "pesquisaUsuarios";

    filtrarUsuarios(campoPesquisa).forEach(usuario => {

        const linha = document.createElement("tr");

        const statusClasse = usuario.status.toLowerCase();

        linha.innerHTML = `
            <td>
                <div class="usuario-nome">
                    <div class="usuario-avatar">
                        ${usuario.nome.charAt(0).toUpperCase()}
                    </div>

                    <span
                        class="nome-clicavel"
                        onclick="visualizarUsuario(${usuario.id})"
                    >
                        ${usuario.nome}
                    </span>
                </div>
            </td>

            <td>${usuario.email}</td>

            <td>${usuario.peso} kg</td>

            <td>${usuario.idade} anos</td>

            <td>${usuario.objetivo}</td>

            <td>
                <span class="status ${statusClasse}">
                    ${usuario.status}
                </span>
            </td>
        `;

        lista.appendChild(linha);

    });

}





// ==========================================
// LISTA DE USUÁRIOS DAS FICHAS
// ==========================================


function mostrarUsuariosFichas() {

    const lista = document.getElementById("listaUsuariosFichas");

    lista.innerHTML = "";

    filtrarUsuarios("pesquisaFichas").forEach(usuario => {

        const linha = document.createElement("tr");

        linha.innerHTML = `
            <td>${usuario.nome}</td>
            <td>${usuario.email}</td>
            <td>${usuario.treinos.length} treino(s)</td>

            <td>
                <button
                    class="botao-acao"
                    onclick="visualizarUsuario(${usuario.id})"
                >
                    Abrir fichas
                </button>
            </td>
        `;

        lista.appendChild(linha);

    });

}

// ==========================================
// EDITAR USUARIOS
// ==========================================

function editarUsuario() {

    if (!usuarioSelecionado) return;

    usuarioEmEdicao = usuarioSelecionado.id;

    document.getElementById("campoMetodoAcesso").hidden = true;

    document.getElementById("tituloModalUsuario").textContent =
        "Editar usuário";

    document.getElementById("nomeUsuario").value =
        usuarioSelecionado.nome;

    document.getElementById("emailUsuario").value =
        usuarioSelecionado.email;

    document.getElementById("pesoUsuario").value =
        usuarioSelecionado.peso || "";

    document.getElementById("idadeUsuario").value =
        usuarioSelecionado.idade || "";

    document.getElementById("objetivoUsuario").value =
        usuarioSelecionado.objetivo || "";

    document.getElementById("observacoesUsuario").value =
        usuarioSelecionado.observacoes || "";

    document.getElementById("mensalidadeUsuario").value =
        usuarioSelecionado.mensalidade || "";

    const campoDataPrimeiroPagamento =
        document.getElementById("dataPrimeiroPagamento");

    campoDataPrimeiroPagamento.value = "";
    campoDataPrimeiroPagamento.required = false;
    campoDataPrimeiroPagamento.disabled = true;

    document.getElementById("modalUsuario").hidden = false;

}


// ==========================================
// ABRIR PERFIL
// ==========================================


function visualizarUsuario(id) {

    usuarioSelecionado = usuarios.find(
        usuario => usuario.id === id
    );

    if (!usuarioSelecionado) return;

    document.getElementById("perfilNome").textContent =
        usuarioSelecionado.nome;

    document.getElementById("perfilEmail").textContent =
        usuarioSelecionado.email;

    document.getElementById("perfilAvatar").textContent =
        usuarioSelecionado.nome.charAt(0).toUpperCase();

    document.getElementById("perfilPeso").textContent =
        usuarioSelecionado.peso ? `${usuarioSelecionado.peso} kg` : "Não informado";

    document.getElementById("perfilIdade").textContent =
        usuarioSelecionado.idade ? `${usuarioSelecionado.idade} anos` : "Não informada";

    document.getElementById("perfilObjetivo").textContent =
        usuarioSelecionado.objetivo || "Não informado";

    document.getElementById("perfilObservacoes").textContent =
        usuarioSelecionado.observacoes || "Nenhuma observação cadastrada.";

    const status = document.getElementById("perfilStatus");

    status.textContent = usuarioSelecionado.status;
    status.className = `status ${usuarioSelecionado.status.toLowerCase()}`;

    document.getElementById("btnBloquearUsuario").textContent =
        usuarioSelecionado.status === "Bloqueado"
            ? "Desbloquear usuário"
            : "Bloquear usuário";

    mostrarTreinosUsuario();

    navegar("perfil");

}



// ==========================================
// MOSTRAR TREINOS DO USUÁRIO
// ==========================================

function mostrarTreinosUsuario() {

    const lista = document.getElementById("listaTreinosUsuario");

    lista.innerHTML = "";

    if (usuarioSelecionado.treinos.length === 0) {

        lista.innerHTML = `
            <p class="mensagem-vazia">
                Este usuário ainda não possui treinos.
            </p>
        `;

        return;

    }

    usuarioSelecionado.treinos.forEach(treino => {

        const card = document.createElement("article");

        card.className = "card-treino";

        card.innerHTML = `
    <div>
        <h3>${treino.nome}</h3>
        <p>${treino.exercicios.length} exercício(s)</p>
    </div>

    <div>
        <button class="botao-acao" onclick="visualizarTreino(${treino.id})">
            Gerenciar exercícios
        </button>

        <button class="botao-acao" onclick="editarTreino(${treino.id})">
            Editar
        </button>

        <button class="botao-acao" onclick="excluirTreino(${treino.id})">
            Excluir
        </button>
    </div>
`;

        lista.appendChild(card);

    });

}


// ==========================================
// ABRIR TREINO SELECIONADO
// ==========================================

function visualizarTreino(id) {

    if (!usuarioSelecionado) {
        alert("Selecione um usuário primeiro.");
        return;
    }

    treinoSelecionado = usuarioSelecionado.treinos.find(
        treino => treino.id === id
    );

    if (!treinoSelecionado) {
        alert("Treino não encontrado.");
        return;
    }

    document.getElementById("tituloTreinoSelecionado").textContent =
        treinoSelecionado.nome;

    mostrarExercicios();

    navegar("exercicios");
}


// ==========================================
// CADASTRAR USUÁRIO
// ==========================================

function cadastrarUsuario() {

    usuarioEmEdicao = null;
    usuarioSelecionado = null;

    document.getElementById("tituloModalUsuario").textContent =
        "Adicionar usuário";

    document.getElementById("formUsuario").reset();

    document.getElementById("campoMetodoAcesso").hidden = false;
    document.getElementById("metodoAcesso").value = "CONVITE";

    const campoDataPrimeiroPagamento =
        document.getElementById("dataPrimeiroPagamento");

    campoDataPrimeiroPagamento.disabled = false;
    campoDataPrimeiroPagamento.required = true;

    document.getElementById("modalUsuario").hidden = false;

    document.getElementById("nomeUsuario").focus();
}


// ==========================================
// BOTÕES DE CADASTRO
// ==========================================

document.getElementById("btnNovoUsuarioLista").addEventListener(
    "click",
    cadastrarUsuario
);


// ==========================================
// VOLTAR PARA USUÁRIOS
// ==========================================

document.getElementById("btnVoltarUsuarios").addEventListener(
    "click",
    () => navegar("usuarios")
);


// ==========================================
// INDICADORES
// ==========================================

function atualizarPainel() {

    const quantidadeFichas = usuarios.reduce(
        (total, usuario) => total + usuario.treinos.length,
        0
    );

    const quantidadeExercicios = usuarios.reduce(
        (total, usuario) => {
            return total + usuario.treinos.reduce(
                (soma, treino) => soma + treino.exercicios.length,
                0
            );
        },
        0
    );

    totalUsuarios.textContent = usuarios.length;
    totalFichas.textContent = quantidadeFichas;
    totalExercicios.textContent = quantidadeExercicios;

    mostrarUsuarios("listaUsuariosDashboard");
    mostrarUsuarios("listaUsuariosCompleta");
    mostrarUsuariosFichas();

    mostrarPagamentos();

}




function registrarPagamento(usuario) {
    usuarioPagamentoAtual = usuario;

    const formulario = document.getElementById("formPagamento");
    const hoje = new Date();

    const dataHoje = [
        hoje.getFullYear(),
        String(hoje.getMonth() + 1).padStart(2, "0"),
        String(hoje.getDate()).padStart(2, "0")
    ].join("-");

    formulario.reset();

    document.getElementById("pagamentoAluno").value = usuario.nome;

    document.getElementById("pagamentoValor").value =
        Number(usuario.mensalidade).toFixed(2);

    document.getElementById("pagamentoData").value = dataHoje;
    document.getElementById("pagamentoData").max = dataHoje;

    document.getElementById("modalPagamento").hidden = false;
}



document.getElementById("btnCancelarPagamento").addEventListener("click", function () {
    document.getElementById("modalPagamento").hidden = true;
    document.getElementById("formPagamento").reset();
    usuarioPagamentoAtual = null;
});


document.getElementById("formPagamento").addEventListener("submit", async function (evento) {
    evento.preventDefault();

    if (!usuarioPagamentoAtual) return;

    const valor = Number(
        document.getElementById("pagamentoValor").value
    );

    const dataPagamento =
        document.getElementById("pagamentoData").value;

    const forma =
        document.getElementById("pagamentoForma").value;

    if (!Number.isFinite(valor) || valor <= 0 || valor > 100000) {
        alert("Informe um valor válido.");
        return;
    }

    if (!dataPagamento || dataPagamento > [
        new Date().getFullYear(),
        String(new Date().getMonth() + 1).padStart(2, "0"),
        String(new Date().getDate()).padStart(2, "0")
    ].join("-")) {
        alert("Informe uma data válida, que não seja futura.");
        return;
    }

    const botao = document.getElementById("btnConfirmarPagamento");

    botao.disabled = true;

    try {
        await requisicaoAdmin(
            `/alunos/${usuarioPagamentoAtual.id}/pagamentos`,
            {
                method: "POST",
                body: JSON.stringify({
                    valor,
                    dataPagamento,
                    forma
                })
            }
        );

        document.getElementById("modalPagamento").hidden = true;
        document.getElementById("formPagamento").reset();
        usuarioPagamentoAtual = null;

        const alunosCarregados = await carregarAlunos();

        if (!alunosCarregados) {
            alert("Pagamento registrado, mas não foi possível atualizar a lista. Recarregue a página.");
            return;
        }

        atualizarPainel();

        alert("Pagamento registrado com sucesso!");

    } catch (erro) {
        console.error("Erro ao registrar pagamento:", erro);
        alert(erro.message || "Não foi possível registrar o pagamento.");

    } finally {
        botao.disabled = false;
    }
});



function mostrarPagamentos() {
    const lista = document.getElementById("listaPagamentos");

    lista.innerHTML = "";

    let totalRecebido = 0;
    let receitaPrevista = 0;
    let emDia = 0;
    let atrasados = 0;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    function calcularVencimento(data) {
        const [ano, mes, dia] = data.split("-").map(Number);
        const vencimento = new Date(ano, mes - 1, 1);

        vencimento.setMonth(vencimento.getMonth() + 1);

        const ultimoDia = new Date(
            vencimento.getFullYear(),
            vencimento.getMonth() + 1,
            0
        ).getDate();

        vencimento.setDate(Math.min(dia, ultimoDia));

        return vencimento;
    }

    function formatarData(data) {
        if (!data) return "Não informado";

        const [ano, mes, dia] = data.split("-");
        return `${dia}/${mes}/${ano}`;
    }

    usuarios.forEach(usuario => {
        const historico = usuario.historicoPagamentos || [];

        historico.forEach(pagamento => {
            totalRecebido += Number(pagamento.valor) || 0;
        });

        const temDados =
            Number(usuario.mensalidade) > 0 &&
            usuario.dataUltimoPagamento;

        let proximoVencimento = null;
        let situacao = "Não configurado";

        if (temDados) {
            receitaPrevista += Number(usuario.mensalidade);

            proximoVencimento = calcularVencimento(
                usuario.dataUltimoPagamento
            );

            if (proximoVencimento <= hoje) {
                situacao = "Vencido";
                atrasados++;
            } else {
                situacao = "Pago";
                emDia++;
            }
        }

        const linha = document.createElement("tr");

        const dados = [
            usuario.nome,
            Number(usuario.mensalidade) > 0
                ? Number(usuario.mensalidade).toLocaleString(
                    "pt-BR",
                    { style: "currency", currency: "BRL" }
                )
                : "Não informado",
            formatarData(usuario.dataUltimoPagamento),
            proximoVencimento
                ? proximoVencimento.toLocaleDateString("pt-BR")
                : "Não informado",
            situacao
        ];

        dados.forEach((texto, indice) => {
            const coluna = document.createElement("td");
            coluna.textContent = texto;

            if (indice === 4) {
                if (situacao === "Pago") {
                    coluna.style.color = "#2563eb";
                    coluna.style.fontWeight = "bold";
                } else if (situacao === "Vencido") {
                    coluna.style.color = "#dc2626";
                    coluna.style.fontWeight = "bold";
                }
            }

            linha.appendChild(coluna);
        });


        const colunaAcao = document.createElement("td");

        if (Number(usuario.mensalidade) > 0 && situacao !== "Pago") {
            const botao = document.createElement("button");

            botao.textContent = "Registrar pagamento";
            botao.className = "botao-principal";

            botao.addEventListener("click", () => {
                registrarPagamento(usuario);
            });

            colunaAcao.appendChild(botao);

        } else if (situacao === "Pago") {
            colunaAcao.textContent = "Pago";
            colunaAcao.style.color = "#2563eb";
            colunaAcao.style.fontWeight = "bold";

        } else {
            colunaAcao.textContent = "—";
        }

        linha.appendChild(colunaAcao);
        lista.appendChild(linha);
    });

    document.getElementById("totalRecebido").textContent =
        totalRecebido.toLocaleString(
            "pt-BR",
            { style: "currency", currency: "BRL" }
        );

    document.getElementById("receitaPrevista").textContent =
        receitaPrevista.toLocaleString(
            "pt-BR",
            { style: "currency", currency: "BRL" }
        );

    document.getElementById("clientesEmDia").textContent = emDia;
    document.getElementById("clientesAtrasados").textContent = atrasados;

    atualizarGraficoPagamentos(emDia, atrasados);
}


//=========================
//Grafico de pagamento
//=========================


function atualizarGraficoPagamentos(emDia, atrasados) {

    const grafico = document.getElementById("graficoPagamentos");

    const total = emDia + atrasados;

    const percentualEmDia = total > 0
        ? (emDia / total) * 100
        : 0;

    const percentualAtrasados = total > 0
        ? (atrasados / total) * 100
        : 0;

    grafico.innerHTML = `
        <div class="grafico-pagamentos">

            <div
                class="grafico-pizza"
                style="background: conic-gradient(
                    #2563eb 0% ${percentualEmDia}%,
                    #dc2626 ${percentualEmDia}% 100%
                );"
            ></div>

            <div class="legenda-pagamentos">

                <div class="item-legenda">
                    <span class="cor-legenda" style="background:#2563eb"></span>
                    Pagos: ${emDia} (${percentualEmDia.toFixed(1)}%)
                </div>

                <div class="item-legenda">
                    <span class="cor-legenda" style="background:#dc2626"></span>
                    Vencidos: ${atrasados} (${percentualAtrasados.toFixed(1)}%)
                </div>

                <strong>Total de clientes: ${total}</strong>

            </div>

        </div>
    `;
}



// ==========================================
// AUTENTICAÇÃO E INICIALIZAÇÃO
// ==========================================

const API_URL = window.CAVERNA_CONFIG.API_URL;
let csrfToken = null;

async function requisicaoAdmin(endpoint, opcoes = {}) {
    const metodo = (opcoes.method || "GET").toUpperCase();

    const headers = {
        ...(opcoes.headers || {})
    };

    if (opcoes.body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    if (!["GET", "HEAD", "OPTIONS"].includes(metodo)) {
        if (!csrfToken) {
            throw new Error("Sessão de segurança inválida. Entre novamente.");
        }

        headers["X-CSRF-Token"] = csrfToken;
    }

    const resposta = await fetch(`${API_URL}${endpoint}`, {
        ...opcoes,
        method: metodo,
        credentials: "include",
        headers
    });

    const dados = await resposta.json().catch(() => ({}));

    if (!resposta.ok || dados.sucesso === false) {
        const mensagem = Array.isArray(dados.message)
            ? dados.message.join(", ")
            : dados.message || dados.mensagem;

        throw new Error(mensagem || `Erro na API (${resposta.status}).`);
    }

    return dados;
}


async function carregarAlunos() {
    try {
        const dados = await requisicaoAdmin("/alunos");

        if (!Array.isArray(dados.alunos)) {
            throw new Error("Resposta inválida da API de alunos.");
        }

        usuarios = dados.alunos;

        return true;

    } catch (erro) {
        console.error("Erro ao carregar alunos:", erro);

        alert(
            erro.message ||
            "Não foi possível carregar os alunos. Atualize a página ou tente novamente."
        );

        return false;
    }
}


async function iniciarPainelAdmin() {

    const painel = document.getElementById("painelAdmin");

    try {

        const resposta = await fetch(`${API_URL}/auth/me`, {
            method: "GET",
            credentials: "include"
        });

        if (!resposta.ok) {
            window.location.replace("../login/");
            return;
        }

        const dados = await resposta.json();

        csrfToken = dados.csrfToken;

        if (!csrfToken) {
            throw new Error("Token de segurança da sessão não encontrado.");
        }

        if (!dados.sucesso || !dados.usuario) {
            window.location.replace("../login/");
            return;
        }

        if (dados.usuario.perfil !== "ADMIN") {
            window.location.replace("../login/");
            return;
        }

        if (dados.usuario.deveTrocarSenha) {
            window.location.replace("../login/");
            return;
        }

        const alunosCarregados = await carregarAlunos();

        if (!alunosCarregados) {
            return;
        }

        painel.hidden = false;

        atualizarPainel();
        navegar("dashboard");

    } catch (erro) {

        console.error("Erro ao verificar sessão:", erro);

        window.location.replace("../login/");

    }

}

iniciarPainelAdmin();




// ==========================================
// PESQUISA DE USUÁRIOS
// ==========================================

document.getElementById("pesquisaDashboard").addEventListener(
    "input",
    () => mostrarUsuarios("listaUsuariosDashboard")
);

document.getElementById("pesquisaUsuarios").addEventListener(
    "input",
    () => mostrarUsuarios("listaUsuariosCompleta")
);

document.getElementById("pesquisaFichas").addEventListener(
    "input",
    function () {
        console.log("PESQUISA ACIONADA:", this.value);
        mostrarUsuariosFichas();
    }
);



// ==========================================
// ADICIONAR TREINO AO USUÁRIO
// ==========================================

function adicionarTreino() {

    if (!usuarioSelecionado) {
        alert("Selecione um usuário primeiro.");
        return;
    }

    treinoEditandoId = null;

    document.getElementById("tituloModalTreino").textContent =
        "Adicionar treino";

    document.getElementById("formTreino").reset();

    document.getElementById("modalTreino").hidden = false;

    document.getElementById("nomeTreino").focus();
}


// ==========================================
// EVENTO DO BOTÃO ADICIONAR TREINO
// ==========================================

document.getElementById("btnAdicionarTreino").addEventListener(
    "click",
    adicionarTreino
);

// ==========================================
// LISTAR EXERCÍCIOS DO TREINO
// ==========================================

function mostrarExercicios() {

    const lista = document.getElementById("listaExerciciosTreino");

    lista.innerHTML = "";

    if (!treinoSelecionado || treinoSelecionado.exercicios.length === 0) {

        lista.innerHTML = `
            <p class="mensagem-vazia">
                Este treino ainda não possui exercícios.
            </p>
        `;

        return;
    }

    treinoSelecionado.exercicios.forEach((exercicio, index) => {

        const card = document.createElement("article");

        card.className = "card-treino";

        card.innerHTML = `
    <div>
        <h3>${exercicio.nome}</h3>
        <p>
            Séries: ${exercicio.series} |
            Repetições: ${exercicio.repeticoes}
        </p>
    </div>

    <div>
        <button class="botao-acao" onclick="editarExercicio(${exercicio.id})">
            Editar
        </button>

        <button class="botao-acao" onclick="excluirExercicio(${exercicio.id})">
            Excluir
        </button>
    </div>
`;

        lista.appendChild(card);

    });
}

// ==========================================
// VOLTAR PARA A LISTA DE TREINOS
// ==========================================

document.getElementById("btnVoltarTreinos").addEventListener(
    "click",
    () => {
        navegar("perfil");
    }
);

// ==========================================
// ABRIR FORMULÁRIO PARA ADICIONAR EXERCÍCIO
// ==========================================

function adicionarExercicio() {

    if (!treinoSelecionado) {
        alert("Selecione um treino primeiro.");
        return;
    }

    exercicioEditandoId = null;

    document.getElementById("tituloModalExercicio").textContent =
        "Adicionar exercício";

    document.getElementById("formExercicio").reset();

    document.getElementById("modalExercicio").hidden = false;

    document.getElementById("nomeExercicio").focus();
}

// Conectar botão
document.getElementById("btnAdicionarExercicio").addEventListener(
    "click",
    adicionarExercicio
);

// ==========================================
// EDITAR EXERCÍCIO PELO FORMULÁRIO
// ==========================================

function editarExercicio(id) {

    const exercicio = treinoSelecionado.exercicios.find(
        item => item.id === id
    );

    if (!exercicio) {
        alert("Exercício não encontrado.");
        return;
    }

    exercicioEditandoId = id;

    document.getElementById("tituloModalExercicio").textContent =
        "Editar exercício";

    document.getElementById("nomeExercicio").value =
        exercicio.nome;

    document.getElementById("seriesExercicio").value =
        exercicio.series;

    document.getElementById("repeticoesExercicio").value =
        exercicio.repeticoes;

    document.getElementById("modalExercicio").hidden = false;

    document.getElementById("nomeExercicio").focus();
}
// ==========================================
// EXCLUIR EXERCÍCIO
// ==========================================


async function excluirExercicio(id) {
    const confirmar = confirm(
        "Tem certeza que deseja excluir este exercício?"
    );

    if (!confirmar) return;

    const exercicio = treinoSelecionado?.exercicios.find(
        item => item.id === id
    );

    if (!exercicio) {
        alert("Exercício não encontrado.");
        return;
    }

    try {
        await requisicaoAdmin(`/exercicios/${id}`, {
            method: "DELETE"
        });

        treinoSelecionado.exercicios =
            treinoSelecionado.exercicios.filter(
                item => item.id !== id
            );

        mostrarExercicios();
        mostrarTreinosUsuario();
        atualizarPainel();

        alert("Exercício excluído com sucesso!");

    } catch (erro) {
        console.error("Erro ao excluir exercício:", erro);
        alert(erro.message || "Não foi possível excluir o exercício.");
    }
}


// ==========================================
// EDITAR TREINO PELO FORMULÁRIO
// ==========================================

function editarTreino(id) {

    const treino = usuarioSelecionado.treinos.find(
        item => item.id === id
    );

    if (!treino) {
        alert("Treino não encontrado.");
        return;
    }

    treinoEditandoId = id;

    document.getElementById("tituloModalTreino").textContent =
        "Editar treino";

    document.getElementById("nomeTreino").value =
        treino.nome;

    document.getElementById("modalTreino").hidden = false;

    document.getElementById("nomeTreino").focus();
}

// ==========================================
// EXCLUIR TREINO
// ==========================================


async function excluirTreino(id) {
    if (!usuarioSelecionado) {
        alert("Selecione um aluno primeiro.");
        return;
    }

    const treino = usuarioSelecionado.treinos.find(
        item => item.id === id
    );

    if (!treino) {
        alert("Treino não encontrado.");
        return;
    }

    const confirmar = confirm(
        `Tem certeza que deseja excluir "${treino.nome}" e todos os seus exercícios?`
    );

    if (!confirmar) return;

    try {
        await requisicaoAdmin(`/divisoes/${id}`, {
            method: "DELETE"
        });

        usuarioSelecionado.treinos =
            usuarioSelecionado.treinos.filter(
                item => item.id !== id
            );

        if (treinoSelecionado?.id === id) {
            treinoSelecionado = null;
        }

        mostrarTreinosUsuario();
        atualizarPainel();

        alert("Treino excluído com sucesso!");

    } catch (erro) {
        console.error("Erro ao excluir treino:", erro);
        alert(erro.message || "Não foi possível excluir o treino.");
    }
}

async function excluirTreino(id) {
    if (!usuarioSelecionado) {
        alert("Selecione um aluno primeiro.");
        return;
    }

    const treino = usuarioSelecionado.treinos.find(
        item => item.id === id
    );

    if (!treino) {
        alert("Treino não encontrado.");
        return;
    }

    const confirmar = confirm(
        `Tem certeza que deseja excluir "${treino.nome}" e todos os seus exercícios?`
    );

    if (!confirmar) return;

    try {
        await requisicaoAdmin(`/divisoes/${id}`, {
            method: "DELETE"
        });

        usuarioSelecionado.treinos =
            usuarioSelecionado.treinos.filter(
                item => item.id !== id
            );

        if (treinoSelecionado?.id === id) {
            treinoSelecionado = null;
        }

        mostrarTreinosUsuario();
        atualizarPainel();

        alert("Treino excluído com sucesso!");

    } catch (erro) {
        console.error("Erro ao excluir treino:", erro);
        alert(erro.message || "Não foi possível excluir o treino.");
    }
}


// ==========================================
// SALVAR EXERCÍCIO PELO FORMULÁRIO
// ==========================================


document.getElementById("formExercicio").addEventListener(
    "submit",
    async function (event) {
        event.preventDefault();

        if (!treinoSelecionado || !usuarioSelecionado) {
            alert("Selecione um aluno e um treino primeiro.");
            return;
        }

        const formulario = this;
        const botaoSalvar = formulario.querySelector('button[type="submit"]');

        const nome = normalizarNome(
            document.getElementById("nomeExercicio").value
        );

        const series = Number(
            document.getElementById("seriesExercicio").value
        );

        const repeticoes = document
            .getElementById("repeticoesExercicio")
            .value.trim();

        if (
            !nome ||
            !Number.isInteger(series) ||
            series < 1 ||
            series > 30 ||
            !repeticoes
        ) {
            alert("Preencha os campos corretamente. O máximo é 30 séries.");
            return;
        }

        const exercicioExistente = exercicioEditandoId !== null
            ? treinoSelecionado.exercicios.find(
                item => item.id === exercicioEditandoId
            )
            : null;

        if (exercicioEditandoId !== null && !exercicioExistente) {
            alert("Exercício não encontrado.");
            return;
        }

        const dados = {
            nome,
            series,
            repeticoes
        };

        // Preserva os campos opcionais já cadastrados.
        if (exercicioExistente) {
            dados.tipo = exercicioExistente.tipo || "AUTO";
            dados.cargaSugerida = exercicioExistente.cargaSugerida ?? null;
            dados.descansoSeg = exercicioExistente.descansoSeg ?? null;
            dados.observacoes = exercicioExistente.observacoes ?? "";
        }

        botaoSalvar.disabled = true;

        try {
            if (exercicioEditandoId !== null) {
                const resposta = await requisicaoAdmin(
                    `/exercicios/${exercicioEditandoId}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify(dados)
                    }
                );

                const indice = treinoSelecionado.exercicios.findIndex(
                    item => item.id === exercicioEditandoId
                );

                treinoSelecionado.exercicios[indice] = resposta.exercicio;

            } else {
                const resposta = await requisicaoAdmin(
                    `/divisoes/${treinoSelecionado.id}/exercicios`,
                    {
                        method: "POST",
                        body: JSON.stringify(dados)
                    }
                );

                treinoSelecionado.exercicios.push(resposta.exercicio);
            }

            document.getElementById("modalExercicio").hidden = true;

            formulario.reset();
            exercicioEditandoId = null;

            mostrarExercicios();
            mostrarTreinosUsuario();
            atualizarPainel();

            alert("Exercício salvo com sucesso!");

        } catch (erro) {
            console.error("Erro ao salvar exercício:", erro);
            alert(erro.message || "Não foi possível salvar o exercício.");

        } finally {
            botaoSalvar.disabled = false;
        }
    }
);


// ==========================================
// CANCELAR FORMULÁRIO
// ==========================================

document.getElementById("btnCancelarExercicio").addEventListener(
    "click",
    function () {
        document.getElementById("modalExercicio").hidden = true;
        exercicioEditandoId = null;
    }
);

// ==========================================
// SALVAR NOVO USUÁRIO
// ==========================================


document.getElementById("formUsuario").addEventListener(
    "submit",
    async function (event) {
        event.preventDefault();

        const formulario = this;
        const botaoSalvar = formulario.querySelector('button[type="submit"]');

        const nome = normalizarNome(
            document.getElementById("nomeUsuario").value
        );

        const email = normalizarEmail(
            document.getElementById("emailUsuario").value
        );

        const mensalidade = Number(
            document.getElementById("mensalidadeUsuario").value
        );

        const peso = Number(
            document.getElementById("pesoUsuario").value
        );

        const idade = Number(
            document.getElementById("idadeUsuario").value
        );

        const objetivo = document.getElementById("objetivoUsuario").value;

        const observacoes = document.getElementById("observacoesUsuario").value.trim();

        const dataPrimeiroPagamento =
            document.getElementById("dataPrimeiroPagamento").value;

        if (
            !nome ||
            !email ||
            !peso ||
            peso <= 0 ||
            !idade ||
            idade <= 0 ||
            idade > 120 ||
            !objetivo ||
            !mensalidade ||
            mensalidade <= 0 ||
            (usuarioEmEdicao === null && !dataPrimeiroPagamento)
        ) {
            alert("Preencha todos os campos corretamente.");
            return;
        }

        const emailExiste = usuarios.some(
            usuario =>
                usuario.email.toLowerCase() === email &&
                usuario.id !== usuarioEmEdicao
        );

        if (emailExiste) {
            alert("Este e-mail já está cadastrado.");
            return;
        }

        if (!csrfToken) {
            alert("Sessão de segurança inválida. Entre novamente.");
            return;
        }

        const estavaEditando = usuarioEmEdicao !== null;

        const dadosAluno = {
            nome,
            email,
            peso,
            idade,
            objetivo,
            observacoes,
            mensalidade
        };

        if (!estavaEditando) {
            dadosAluno.dataPrimeiroPagamento = dataPrimeiroPagamento;
            dadosAluno.metodoAcesso =
                document.getElementById("metodoAcesso").value;
        }

        botaoSalvar.disabled = true;

        try {
            const url = estavaEditando
                ? `${API_URL}/alunos/${usuarioEmEdicao}`
                : `${API_URL}/alunos`;

            const resposta = await fetch(url, {
                method: estavaEditando ? "PATCH" : "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-Token": csrfToken
                },
                body: JSON.stringify(dadosAluno)
            });

            const dados = await resposta.json();

            if (!resposta.ok || !dados.sucesso) {
                throw new Error(
                    dados.message ||
                    dados.mensagem ||
                    "Não foi possível salvar o aluno."
                );
            }

            const alunosCarregados = await carregarAlunos();

            if (!alunosCarregados) {
                throw new Error(
                    "O aluno foi salvo, mas não foi possível atualizar a listagem. Atualize a página."
                );
            }

            document.getElementById("modalUsuario").hidden = true;
            formulario.reset();

            usuarioEmEdicao = null;

            atualizarPainel();

            if (estavaEditando) {
                const alunoAtualizado = usuarios.find(
                    usuario => usuario.id === dados.aluno.id
                );

                if (alunoAtualizado) {
                    visualizarUsuario(alunoAtualizado.id);
                }

                alert("Aluno atualizado com sucesso!");
            } else if (dados.senhaTemporaria) {
                // Copia automaticamente a senha para facilitar a entrega ao aluno.
                try {
                    await navigator.clipboard.writeText(dados.senhaTemporaria);

                    alert(
                        "Aluno cadastrado!\n\n" +
                        "Senha temporária: " + dados.senhaTemporaria +
                        "\n\nA senha foi copiada. Entregue-a ao aluno para o primeiro acesso."
                    );
                } catch {
                    window.prompt(
                        "Aluno cadastrado! Copie a senha temporária abaixo:",
                        dados.senhaTemporaria
                    );
                }
            } else {
                alert(
                    dados.conviteEnviado
                        ? "Aluno cadastrado e convite enviado por e-mail!"
                        : "Aluno cadastrado, mas o convite não foi enviado. Será necessário reenviar o convite ou gerar uma senha temporária."
                );
            }

        } catch (erro) {
            console.error("Erro ao salvar aluno:", erro);
            alert(erro.message || "Erro ao salvar aluno.");

        } finally {
            botaoSalvar.disabled = false;
        }
    }
);


// ==========================================
// CANCELAR CADASTRO DE USUÁRIO
// ==========================================

document.getElementById("btnCancelarUsuario").addEventListener(
    "click",
    function () {

        document.getElementById("modalUsuario").hidden = true;

        document.getElementById("formUsuario").reset();

    }
);

// ==========================================
// SALVAR TREINO PELO FORMULÁRIO
// ==========================================


document.getElementById("formTreino").addEventListener(
    "submit",
    async function (event) {
        event.preventDefault();

        if (!usuarioSelecionado) {
            alert("Selecione um usuário primeiro.");
            return;
        }

        const formulario = this;
        const botaoSalvar = formulario.querySelector('button[type="submit"]');

        const nome = normalizarNome(
            document.getElementById("nomeTreino").value
        );

        if (!nome) {
            alert("Informe o nome do treino.");
            return;
        }

        const nomeExiste = usuarioSelecionado.treinos.some(
            treino =>
                treino.nome.toLowerCase() === nome.toLowerCase() &&
                treino.id !== treinoEditandoId
        );

        if (nomeExiste) {
            alert("Este usuário já possui um treino com esse nome.");
            return;
        }

        if (treinoEditandoId !== null) {
            const treino = usuarioSelecionado.treinos.find(
                item => item.id === treinoEditandoId
            );

            if (!treino) {
                alert("Treino não encontrado.");
                return;
            }
        }

        botaoSalvar.disabled = true;

        try {
            // Garante que o aluno tenha uma ficha ativa.
            if (!usuarioSelecionado.fichaId) {
                const respostaFicha = await requisicaoAdmin("/fichas", {
                    method: "POST",
                    body: JSON.stringify({
                        alunoId: usuarioSelecionado.id,
                        nome: "Ficha de treino"
                    })
                });

                usuarioSelecionado.fichaId = respostaFicha.ficha.id;
            }

            if (treinoEditandoId !== null) {
                const resposta = await requisicaoAdmin(
                    `/divisoes/${treinoEditandoId}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify({ nome })
                    }
                );

                const treino = usuarioSelecionado.treinos.find(
                    item => item.id === treinoEditandoId
                );

                treino.nome = resposta.treino.nome;

            } else {
                const resposta = await requisicaoAdmin(
                    `/fichas/${usuarioSelecionado.fichaId}/divisoes`,
                    {
                        method: "POST",
                        body: JSON.stringify({ nome })
                    }
                );

                usuarioSelecionado.treinos.push({
                    ...resposta.treino,
                    exercicios: resposta.treino.exercicios || []
                });
            }

            document.getElementById("modalTreino").hidden = true;
            formulario.reset();
            treinoEditandoId = null;

            mostrarTreinosUsuario();
            atualizarPainel();

            alert("Treino salvo com sucesso!");

        } catch (erro) {
            console.error("Erro ao salvar treino:", erro);
            alert(erro.message || "Não foi possível salvar o treino.");

        } finally {
            botaoSalvar.disabled = false;
        }
    }
);


// ==========================================
// CANCELAR FORMULÁRIO DE TREINO
// ==========================================

document.getElementById("btnCancelarTreino").addEventListener(
    "click",
    function () {

        document.getElementById("modalTreino").hidden = true;

        document.getElementById("formTreino").reset();

        treinoEditandoId = null;

    }
);

// ==========================================
// BOTÃO EDITAR USUARIO
// ==========================================

document.getElementById("btnEditarUsuario").addEventListener(
    "click",
    editarUsuario
);


// ==========================================
// BOTÃO BLOQUEAR USUARIO
// ==========================================

document.getElementById("btnBloquearUsuario").addEventListener(
    "click",
    async function () {
        if (!usuarioSelecionado) return;

        const idUsuario = usuarioSelecionado.id;
        const estaBloqueado = usuarioSelecionado.status === "Bloqueado";

        const acao = estaBloqueado ? "desbloquear" : "bloquear";

        const confirmar = confirm(
            `Tem certeza que deseja ${acao} ${usuarioSelecionado.nome}?`
        );

        if (!confirmar) return;

        try {
            const endpoint = estaBloqueado
                ? `/alunos/${idUsuario}/desbloquear`
                : `/alunos/${idUsuario}/bloquear`;

            await requisicaoAdmin(endpoint, {
                method: "POST"
            });

            const carregou = await carregarAlunos();

            if (!carregou) return;

            atualizarPainel();

            visualizarUsuario(idUsuario);

            alert(
                estaBloqueado
                    ? "Usuário desbloqueado com sucesso!"
                    : "Usuário bloqueado com sucesso!"
            );

        } catch (erro) {
            console.error("Erro ao alterar bloqueio:", erro);
            alert(erro.message || "Não foi possível alterar o bloqueio.");
        }
    }
);

// ==========================================
// BOTÃO EXCLUIR USUARIO
// ==========================================

document.getElementById("btnExcluirUsuario").addEventListener(
    "click",
    async function () {
        if (!usuarioSelecionado) return;

        const idUsuario = usuarioSelecionado.id;
        const nomeUsuario = usuarioSelecionado.nome;

        const confirmar = confirm(
            `Tem certeza que deseja excluir ${nomeUsuario}?\n\n` +
            "O acesso será encerrado e o cadastro deixará de aparecer " +
            "na lista. O histórico de pagamentos, fichas e treinos será preservado."
        );

        if (!confirmar) return;

        try {
            await requisicaoAdmin(`/alunos/${idUsuario}`, {
                method: "DELETE"
            });

            usuarioSelecionado = null;

            const carregou = await carregarAlunos();

            if (!carregou) return;

            atualizarPainel();

            navegar("usuarios");

            alert("Usuário excluído com sucesso!");

        } catch (erro) {
            console.error("Erro ao excluir usuário:", erro);
            alert(erro.message || "Não foi possível excluir o usuário.");
        }
    }
);

// SAIR DA CONTA
const botaoSairAdmin = document.getElementById("btnSairAdmin");

botaoSairAdmin.addEventListener("click", async function () {
    if (!confirm("Deseja realmente sair da sua conta?")) {
        return;
    }

    botaoSairAdmin.disabled = true;
    botaoSairAdmin.textContent = "Saindo...";

    try {
        await requisicaoAdmin("/auth/logout", {
            method: "POST"
        });

        window.location.replace("../login/");

    } catch (erro) {
        alert(erro.message);
        botaoSairAdmin.disabled = false;
        botaoSairAdmin.textContent = "Sair";
    }
});