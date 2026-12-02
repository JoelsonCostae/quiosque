
let perfilSelecionado = "";
let quiosqueEditandoId = null;

/* =========================
   NAVEGAÇÃO
========================= */

function entrarComo(perfil) {
    perfilSelecionado = perfil;

    document.getElementById("cabecalhoInicial").classList.add("oculto");
    document.getElementById("inicio").classList.add("oculto");
    document.getElementById("areaSistema").classList.remove("oculto");

    const perfilAtual = document.getElementById("perfilAtual");

    if (perfil === "funcionario") {
        perfilAtual.textContent = "🛠️ Funcionário";
    } else {
        perfilAtual.textContent = "🏖️ Associado";
    }

    mostrarPagina("dashboard");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function voltarInicio() {
    document.getElementById("areaSistema").classList.add("oculto");
    document.getElementById("inicio").classList.remove("oculto");
    document.getElementById("cabecalhoInicial").classList.remove("oculto");

    quiosqueEditandoId = null;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function mostrarPagina(pagina) {
    const titulo = document.getElementById("tituloPagina");
    const conteudo = document.getElementById("conteudoPerfil");

    quiosqueEditandoId = null;

    if (perfilSelecionado === "associado") {
        mostrarPaginaAssociado(pagina, titulo, conteudo);
        return;
    }

    mostrarPaginaFuncionario(pagina, titulo, conteudo);
}

/* =========================
   ÁREA FUNCIONÁRIO
========================= */

function mostrarPaginaFuncionario(pagina, titulo, conteudo) {
    switch (pagina) {
        case "dashboard":
            titulo.innerHTML = `
                <h1>Dashboard</h1>
                <p>Visão geral do gerenciamento de quiosques.</p>
            `;

            conteudo.innerHTML = `
                <div class="dashboard-cards">
                    <article class="dashboard-card">
                        <span>🏝️</span>
                        <h3>Quiosques cadastrados</h3>
                        <strong>${obterQuiosques().length}</strong>
                    </article>

                    <article class="dashboard-card">
                        <span>📅</span>
                        <h3>Reservas pendentes</h3>
                        <strong>${obterReservas().filter(r => r.status === "Pendente").length}</strong>
                    </article>

                    <article class="dashboard-card">
                        <span>🔑</span>
                        <h3>Em utilização</h3>
                        <strong>${obterReservas().filter(r => r.status === "Em utilização").length}</strong>
                    </article>

                    <article class="dashboard-card">
                        <span>📋</span>
                        <h3>Reservas registradas</h3>
                        <strong>${obterReservas().length}</strong>
                    </article>
                </div>

                <div class="painel-boas-vindas">
                    <h2>Bem-vindo ao painel administrativo!</h2>
                    <p>Utilize o menu acima para gerenciar quiosques, solicitações de reservas, ocupações e histórico.</p>
                </div>
            `;
            break;

        case "quiosques":
            titulo.innerHTML = `
                <h1>Quiosques</h1>
                <p>Cadastre e gerencie os espaços do clube.</p>
            `;

            renderizarQuiosques(conteudo);
            break;

       case "reservas":
    titulo.innerHTML = `
        <h1>Reservas</h1>
        <p>Solicite um quiosque ou consulte suas solicitações.</p>
    `;

    renderizarFormularioReserva(conteudo);
    renderizarMinhasReservas(conteudo);
    break;

       
case "ocupacao":
    titulo.innerHTML = `
        <h1>Ocupação</h1>
        <p>Controle a utilização dos quiosques.</p>
    `;

    renderizarOcupacao(conteudo);
    break;


        case "historico":
    titulo.innerHTML = `
        <h1>Histórico</h1>
        <p>Consulte o registro de reservas anteriores.</p>
    `;
        renderizarHistorico(conteudo);
    break;
    }
}

/* =========================
   ÁREA ASSOCIADO
========================= */

function mostrarPaginaAssociado(pagina, titulo, conteudo) {
    switch (pagina) {
        case "dashboard": {
    titulo.innerHTML = `
        <h1>Área do Associado</h1>
        <p>Consulte os espaços e organize suas reservas.</p>
    `;

    const reservas = obterReservas();
    const quiosques = obterQuiosques();

    const pendentes = reservas.filter(r => r.status === "Pendente").length;
    const aprovadas = reservas.filter(r => r.status === "Aprovada").length;
    const ativos = quiosques.filter(q => q.status === "Ativo").length;

    conteudo.innerHTML = `
        <div class="dashboard-cards">

            <article class="dashboard-card">
                <span>🏝️</span>
                <h3>Quiosques disponíveis</h3>
                <strong>${ativos}</strong>
            </article>

            <article class="dashboard-card">
                <span>📋</span>
                <h3>Solicitações registradas</h3>
                <strong>${reservas.length}</strong>
            </article>

            <article class="dashboard-card">
                <span>⏳</span>
                <h3>Pendentes</h3>
                <strong>${pendentes}</strong>
            </article>

            <article class="dashboard-card">
                <span>✅</span>
                <h3>Aprovadas</h3>
                <strong>${aprovadas}</strong>
            </article>

        </div>

        <div class="painel-boas-vindas">
            <h2>Bem-vindo ao QuiosqueFácil!</h2>
            <p>Consulte os quiosques disponíveis no clube e acompanhe suas solicitações de reserva.</p>

            <div class="acoes-quiosque">
                <button class="botao-principal" onclick="mostrarPagina('quiosques')">
                    Ver quiosques
                </button>

                <button class="botao-principal" onclick="mostrarPagina('reservas')">
                    Solicitar reserva
                </button>
            </div>
        </div>
    `;
    break;
}

        case "quiosques":
    titulo.innerHTML = `
        <h1>Quiosques disponíveis</h1>
        <p>Consulte os espaços disponíveis no clube.</p>
    `;

    renderizarQuiosquesAssociado(conteudo);
    break;

        case "reservas":
    titulo.innerHTML = `
        <h1>Minhas reservas</h1>
        <p>Solicite a utilização de um quiosque.</p>
    `;

    renderizarFormularioReserva(conteudo);
    break;

        case "ocupacao":
            titulo.innerHTML = `
                <h1>Utilização</h1>
                <p>Informações sobre a utilização dos espaços.</p>
            `;

            conteudo.innerHTML = `
                <div class="painel-boas-vindas">
                    <h2>Utilização dos quiosques</h2>
                    <p>Esta área apresentará informações sobre a utilização dos espaços.</p>
                </div>
            `;
            break;

        case "historico":
    titulo.innerHTML = `
        <h1>Histórico</h1>
        <p>Consulte suas solicitações anteriores.</p>
    `;

    renderizarHistoricoAssociado(conteudo);
    break;
    }
}

/* =========================
   ARMAZENAMENTO LOCAL
========================= */

function obterQuiosques() {
    return JSON.parse(localStorage.getItem("quiosques")) || [];
}

function obterReservas() {
    return JSON.parse(localStorage.getItem("reservas")) || [];
}

/* =========================
   CADASTRO E EDIÇÃO
========================= */

function renderizarQuiosques(conteudo) {
    const quiosques = obterQuiosques();

    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Novo quiosque</h2>

            <form id="formQuiosque" class="formulario">

                <div class="campo">
                    <label for="nomeQuiosque">Nome do quiosque</label>
                    <input
                        type="text"
                        id="nomeQuiosque"
                        placeholder="Ex: Quiosque 01"
                        required
                    >
                </div>

                <div class="campo">
                    <label for="capacidadeQuiosque">Capacidade máxima de pessoas</label>
                    <input
                        type="number"
                        id="capacidadeQuiosque"
                        min="1"
                        placeholder="Ex: 20"
                        required
                    >
                </div>

                <div class="campo">
                    <label for="descricaoQuiosque">Descrição</label>
                    <textarea
                        id="descricaoQuiosque"
                        placeholder="Descreva o espaço..."
                        rows="3"
                    ></textarea>
                </div>

                <div class="campo">
                    <label for="statusQuiosque">Status</label>
                    <select id="statusQuiosque">
                        <option value="Ativo">Ativo</option>
                        <option value="Manutenção">Manutenção</option>
                        <option value="Inativo">Inativo</option>
                    </select>
                </div>

                <div class="acoes-quiosque">

                    <button
                        type="submit"
                        class="botao-principal"
                        id="botaoSalvarQuiosque"
                    >
                        Cadastrar quiosque
                    </button>

                    <button
                        type="button"
                        class="botao-editar oculto"
                        id="botaoCancelarEdicao"
                        onclick="cancelarEdicaoQuiosque()"
                    >
                        Cancelar edição
                    </button>

                </div>
            </form>
        </div>

        <div class="painel-boas-vindas">
            <h2>Quiosques cadastrados (${quiosques.length})</h2>

            <div id="listaQuiosques">
                ${gerarListaQuiosques(quiosques)}
            </div>
        </div>
    `;

    const formulario = document.getElementById("formQuiosque");

    formulario.addEventListener("submit", function(event) {
        event.preventDefault();

        const nome = document.getElementById("nomeQuiosque").value.trim();
        const capacidade = Number(document.getElementById("capacidadeQuiosque").value);
        const descricao = document.getElementById("descricaoQuiosque").value.trim();
        const status = document.getElementById("statusQuiosque").value;

        if (!nome || capacidade < 1) {
            alert("Preencha o nome e uma capacidade válida.");
            return;
        }

        const quiosquesAtuais = obterQuiosques();

        const nomeDuplicado = quiosquesAtuais.some(q =>
            q.nome.toLowerCase() === nome.toLowerCase() &&
            q.id !== quiosqueEditandoId
        );

        if (nomeDuplicado) {
            alert("Já existe um quiosque com esse nome.");
            return;
        }

        /* EDIÇÃO */
        if (quiosqueEditandoId !== null) {

            const indice = quiosquesAtuais.findIndex(
                q => q.id === quiosqueEditandoId
            );

            if (indice === -1) {
                alert("Quiosque não encontrado.");

                quiosqueEditandoId = null;
                renderizarQuiosques(conteudo);
                return;
            }

            quiosquesAtuais[indice] = {
                ...quiosquesAtuais[indice],
                nome: nome,
                capacidade: capacidade,
                descricao: descricao,
                status: status
            };

            alert("Quiosque atualizado com sucesso!");

        } else {

            /* CADASTRO */
            const novoQuiosque = {
                id: Date.now(),
                nome: nome,
                capacidade: capacidade,
                descricao: descricao,
                status: status
            };

            quiosquesAtuais.push(novoQuiosque);

            alert("Quiosque cadastrado com sucesso!");
        }

        localStorage.setItem(
            "quiosques",
            JSON.stringify(quiosquesAtuais)
        );

        quiosqueEditandoId = null;

        renderizarQuiosques(conteudo);
    });
}

/* =========================
   LISTAGEM
========================= */


function gerarListaQuiosques(quiosques) {
    if (quiosques.length === 0) {
        return `
            <p class="mensagem-vazia">
                Nenhum quiosque cadastrado até o momento.
            </p>
        `;
    }

    return `
        <div class="lista-quiosques">

            ${quiosques.map(q => `
                <article class="item-quiosque">

                    <div>
                        <h3>${escaparHTML(q.nome)}</h3>

                        <p>
                            <strong>Capacidade:</strong>
                            ${q.capacidade} pessoas
                        </p>

                        <p>
                            <strong>Status:</strong>
                            ${escaparHTML(q.status)}
                        </p>

                        <p>
                            ${escaparHTML(q.descricao || "Sem descrição.")}
                        </p>
                    </div>

                    <div class="acoes-quiosque">
                        <button
                            class="botao-editar"
                            onclick="editarQuiosque(${q.id})"
                        >
                            Editar
                        </button>

                        <button
                            class="botao-excluir"
                            onclick="excluirQuiosque(${q.id})"
                        >
                            Excluir
                        </button>
                    </div>

                </article>
            `).join("")}

        </div>
    `;
}


/* =========================
   INICIAR EDIÇÃO
========================= */

function editarQuiosque(id) {
    const quiosques = obterQuiosques();

    const quiosque = quiosques.find(q => q.id === id);

    if (!quiosque) {
        alert("Quiosque não encontrado.");
        return;
    }

    quiosqueEditandoId = id;

    document.getElementById("nomeQuiosque").value = quiosque.nome;

    document.getElementById("capacidadeQuiosque").value =
        quiosque.capacidade;

    document.getElementById("descricaoQuiosque").value =
        quiosque.descricao || "";

    document.getElementById("statusQuiosque").value =
        quiosque.status;

    document.getElementById("botaoSalvarQuiosque").textContent =
        "Salvar alterações";

    document.getElementById("botaoCancelarEdicao").classList.remove("oculto");

    document.getElementById("nomeQuiosque").focus();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* =========================
   CANCELAR EDIÇÃO
========================= */

function cancelarEdicaoQuiosque() {
    quiosqueEditandoId = null;

    mostrarPagina("quiosques");
}

/* =========================
   EXCLUSÃO
========================= */

function excluirQuiosque(id) {
    const confirmar = confirm("Deseja realmente excluir este quiosque?");

    if (!confirmar) {
        return;
    }

    const quiosques = obterQuiosques().filter(q => q.id !== id);

    localStorage.setItem("quiosques", JSON.stringify(quiosques));

    quiosqueEditandoId = null;

    mostrarPagina("quiosques");
}

/* =========================
   SEGURANÇA HTML
========================= */

function escaparHTML(texto) {
    return String(texto).replace(/[&<>"']/g, function(caractere) {
        const entidades = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entidades[caractere];
    });
}
/* =========================
   TELA DE RESERVAS
========================= */


/* =========================
   RESERVAS DO FUNCIONÁRIO
========================= */

function renderizarReservasFuncionario(conteudo) {
    const reservas = obterReservas();

    if (reservas.length === 0) {
        conteudo.innerHTML = `
            <div class="painel-boas-vindas">
                <h2>Solicitações de reserva</h2>
                <p>Nenhuma reserva registrada até o momento.</p>
            </div>
        `;
        return;
    }

    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Solicitações de reserva (${reservas.length})</h2>
        </div>

        <div class="lista-quiosques">

            ${reservas.map(r => `
                <article class="item-quiosque">

                    <div>
                        <h3>${escaparHTML(r.quiosqueNome)}</h3>

                        <p>
                            <strong>Associado:</strong>
                            ${escaparHTML(r.associado)}
                        </p>

                        <p>
                            <strong>Data:</strong>
                            ${escaparHTML(r.data.split("-").reverse().join("/"))}
                        </p>

                        <p>
                            <strong>Período:</strong>
                            ${escaparHTML(r.periodo)}
                        </p>

                        <p>
                            <strong>Pessoas:</strong>
                            ${r.quantidade}
                        </p>

                        <p class="linha-status">
                            <strong>Status:</strong>
                            <span class="status-reserva status-${r.status.toLowerCase().replaceAll(" ", "-")}">
                                ${escaparHTML(r.status)}
                            </span>
                        </p>
                    </div>

                    ${
                        r.status === "Pendente"
                        ? `
                            <div class="acoes-quiosque">

                                <button
                                    class="botao-principal"
                                    onclick="aprovarReserva(${r.id})"
                                >
                                    Aprovar
                                </button>

                                <button
                                    class="botao-excluir"
                                    onclick="recusarReserva(${r.id})"
                                >
                                    Recusar
                                </button>

                            </div>
                        `
                        : ""
                    }

                </article>
            `).join("")}

        </div>
    `;
}

/* =========================
   APROVAR RESERVA
========================= */

function aprovarReserva(id) {
    const reservas = obterReservas();

    const reserva = reservas.find(r => r.id === id);

    if (!reserva) {
        alert("Reserva não encontrada.");
        return;
    }

    if (reserva.status !== "Pendente") {
        alert("Esta reserva não está pendente.");
        return;
    }

    const quiosques = obterQuiosques();

    const quiosque = quiosques.find(
        q => q.id === reserva.quiosqueId
    );

    if (!quiosque || quiosque.status !== "Ativo") {
        alert("Este quiosque não está ativo.");
        return;
    }

    if (reserva.quantidade > quiosque.capacidade) {
        alert("A quantidade de pessoas ultrapassa a capacidade do quiosque.");
        return;
    }

    const conflito = reservas.some(r =>
        r.id !== reserva.id &&
        r.quiosqueId === reserva.quiosqueId &&
        r.data === reserva.data &&
        r.periodo === reserva.periodo &&
        (r.status === "Aprovada" || r.status === "Em utilização")
    );

    if (conflito) {
        alert("Já existe uma reserva aprovada para este quiosque, data e período.");
        return;
    }

    const confirmar = confirm(
        `Deseja aprovar a reserva de ${reserva.associado}?`
    );

    if (!confirmar) {
        return;
    }

    reserva.status = "Aprovada";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    alert("Reserva aprovada!");

    mostrarPagina("reservas");
}

/* =========================
   RECUSAR RESERVA
========================= */

function recusarReserva(id) {
    const reservas = obterReservas();

    const reserva = reservas.find(r => r.id === id);

    if (!reserva) {
        alert("Reserva não encontrada.");
        return;
    }

    if (reserva.status !== "Pendente") {
        alert("Esta reserva não está pendente.");
        return;
    }

    const confirmar = confirm(
        `Deseja recusar a reserva de ${reserva.associado}?`
    );

    if (!confirmar) {
        return;
    }

    reserva.status = "Recusada";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    alert("Reserva recusada.");

    mostrarPagina("reservas");
}

/* =========================
   QUIOSQUES DO ASSOCIADO
========================= */

function renderizarQuiosquesAssociado(conteudo) {
    const quiosques = obterQuiosques();

    const quiosquesAtivos = quiosques.filter(
        q => q.status === "Ativo"
    );

    if (quiosquesAtivos.length === 0) {
        conteudo.innerHTML = `
            <div class="painel-boas-vindas">
                <h2>Nenhum quiosque disponível</h2>
                <p>Não existem quiosques ativos cadastrados no momento.</p>
            </div>
        `;
        return;
    }

    conteudo.innerHTML = `
        <div class="lista-quiosques">

            ${quiosquesAtivos.map(q => `
                <article class="item-quiosque">

                    <div>
                        <h3>${escaparHTML(q.nome)}</h3>

                        <p>
                            <strong>Capacidade:</strong>
                            ${q.capacidade} pessoas
                        </p>

                        <p>
                            <strong>Status:</strong>
                            ${escaparHTML(q.status)}
                        </p>

                        <p>
                            ${escaparHTML(q.descricao || "Sem descrição.")}
                        </p>
                    </div>

                </article>
            `).join("")}

        </div>
    `;
}

/* =========================
   FORMULÁRIO DE RESERVA
========================= */


function renderizarFormularioReserva(conteudo) {
    const quiosques = obterQuiosques().filter(
        q => q.status === "Ativo"
    );

    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Solicitar reserva</h2>

            ${
                quiosques.length === 0
                ? `<p>Não existem quiosques ativos para reservar.</p>`
                : `
                    <form id="formReserva" class="formulario">

                        <div class="campo">
                            <label for="nomeAssociadoReserva">
                                Nome do associado
                            </label>
                            <input type="text" id="nomeAssociadoReserva"
                                placeholder="Digite seu nome" required>
                        </div>

                        <div class="campo">
                            <label for="quiosqueReserva">Quiosque</label>
                            <select id="quiosqueReserva" required>
                                <option value="">Selecione um quiosque</option>
                                ${quiosques.map(q => `
                                    <option value="${q.id}">
                                        ${escaparHTML(q.nome)} - Capacidade: ${q.capacidade}
                                    </option>
                                `).join("")}
                            </select>
                        </div>

                        <div class="campo">
                            <label for="dataReserva">Data</label>
                            <input type="date" id="dataReserva" required>
                        </div>

                        <div class="campo">
                            <label for="periodoReserva">Período</label>
                            <select id="periodoReserva" required>
                                <option value="">Selecione um período</option>
                                <option value="Manhã">Manhã (08h às 12h)</option>
                                <option value="Tarde">Tarde (13h às 17h)</option>
                            </select>
                        </div>

                        <div class="campo">
                            <label for="quantidadeReserva">
                                Quantidade de pessoas
                            </label>
                            <input type="number" id="quantidadeReserva"
                                min="1" placeholder="Ex: 10" required>
                        </div>

                        <button type="submit" class="botao-principal">
                            Solicitar reserva
                        </button>
                    </form>
                `
            }
        </div>

        <div class="painel-boas-vindas">
            <h2>Consultar minhas reservas</h2>
            <p>Informe seu nome para consultar suas solicitações.</p>

            <div class="campo">
                <label for="nomeConsultaReserva">Nome do associado</label>
                <input type="text" id="nomeConsultaReserva"
                    placeholder="Digite seu nome">
            </div>

            <button class="botao-principal"
                onclick="consultarMinhasReservas()">
                Consultar reservas
            </button>

            <div id="resultadoMinhasReservas"></div>
        </div>
    `;

    /* Configuração da data mínima */
    const campoData = document.getElementById("dataReserva");

    if (campoData) {
        const hoje = new Date();
        const ano = hoje.getFullYear();
        const mes = String(hoje.getMonth() + 1).padStart(2, "0");
        const dia = String(hoje.getDate()).padStart(2, "0");

        campoData.min = `${ano}-${mes}-${dia}`;
    }

    /* Envio do formulário de reserva */
    const form = document.getElementById("formReserva");

    if (form) {
        form.addEventListener("submit", function(event) {
            event.preventDefault();

            const nomeAssociado = document.getElementById("nomeAssociadoReserva").value.trim();
            const quiosqueId = Number(document.getElementById("quiosqueReserva").value);
            const data = document.getElementById("dataReserva").value;
            const periodo = document.getElementById("periodoReserva").value;
            const quantidade = Number(document.getElementById("quantidadeReserva").value);

            const quiosquesAtuais = obterQuiosques();

            const quiosque = quiosquesAtuais.find(
                q => q.id === quiosqueId && q.status === "Ativo"
            );

            if (!nomeAssociado || !quiosque || !data || !periodo || quantidade < 1) {
                alert("Preencha todos os campos corretamente.");
                return;
            }

            if (data < campoData.min) {
                alert("Não é possível solicitar reservas para datas anteriores a hoje.");
                return;
            }

            if (quantidade > quiosque.capacidade) {
                alert(
                    `Este quiosque comporta no máximo ${quiosque.capacidade} pessoas.`
                );
                return;
            }

            const reservasAtuais = obterReservas();

            const novaReserva = {
                id: Date.now(),
                associado: nomeAssociado,
                quiosqueId: quiosque.id,
                quiosqueNome: quiosque.nome,
                data: data,
                periodo: periodo,
                quantidade: quantidade,
                status: "Pendente"
            };

            reservasAtuais.push(novaReserva);

            localStorage.setItem(
                "reservas",
                JSON.stringify(reservasAtuais)
            );

            alert("Solicitação de reserva enviada com sucesso!");

            renderizarFormularioReserva(conteudo);
        });
    }
}
function renderizarMinhasReservas(conteudo) {
    const reservas = obterReservas();

    conteudo.innerHTML = `
        <div class="formulario">
            <h2>Minhas reservas</h2>
            <p>Informe seu nome para consultar suas solicitações.</p>

            <div class="campo">
                <label for="nomeConsultaReserva">Nome do associado</label>
                <input type="text" id="nomeConsultaReserva"
                    placeholder="Digite seu nome">
            </div>

            <button class="botao-principal"
                onclick="consultarMinhasReservas()">
                Consultar reservas
            </button>
        </div>

        <div id="resultadoMinhasReservas"></div>
    `;
}

function consultarMinhasReservas() {
    const nome = document.getElementById("nomeConsultaReserva").value.trim();
    const resultado = document.getElementById("resultadoMinhasReservas");

    if (!nome) {
        alert("Digite seu nome para consultar.");
        return;
    }

    const reservas = obterReservas();

    const minhasReservas = reservas.filter(r =>
        r.associado.toLowerCase() === nome.toLowerCase()
    );

    if (minhasReservas.length === 0) {
        resultado.innerHTML = `
            <div class="painel-boas-vindas">
                <h2>Nenhuma reserva encontrada</h2>
                <p>Não encontramos reservas vinculadas a esse nome.</p>
            </div>
        `;
        return;
    }

    resultado.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Suas solicitações (${minhasReservas.length})</h2>
        </div>

        <div class="lista-quiosques">
            ${minhasReservas.map(r => `
                <article class="item-quiosque">
                    <div>
                        <h3>${escaparHTML(r.quiosqueNome)}</h3>

                        <p><strong>Data:</strong>
                            ${escaparHTML(r.data.split("-").reverse().join("/"))}
                        </p>

                        <p><strong>Período:</strong>
                            ${escaparHTML(r.periodo)}
                        </p>

                        <p><strong>Pessoas:</strong>
                            ${r.quantidade}
                        </p>

                        <p><strong>Status:</strong>
                            ${escaparHTML(r.status)}
                        </p>

                        ${
                            r.status === "Pendente" || r.status === "Aprovada"
                            ? `
                                <button class="botao-excluir"
                                    onclick="cancelarReservaAssociado(${r.id})">
                                    Cancelar reserva
                                </button>
                            `
                            : ""
                        }
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}

function cancelarReservaAssociado(id) {
    const reservas = obterReservas();

    const reserva = reservas.find(r => r.id === id);

    if (!reserva) {
        alert("Reserva não encontrada.");
        return;
    }

    if (reserva.status !== "Pendente" && reserva.status !== "Aprovada") {
        alert("Esta reserva não pode mais ser cancelada.");
        return;
    }

    const confirmar = confirm(
        "Tem certeza que deseja cancelar esta reserva?"
    );

    if (!confirmar) {
        return;
    }

    reserva.status = "Cancelada";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    alert("Reserva cancelada com sucesso!");

    consultarMinhasReservas();
}



function renderizarOcupacao(conteudo) {
    const reservas = obterReservas();

    const reservasAtivas = reservas.filter(r =>
        r.status === "Aprovada" || r.status === "Em utilização"
    );

    if (reservasAtivas.length === 0) {
        conteudo.innerHTML = `
            <div class="painel-boas-vindas">
                <h2>Nenhum quiosque em operação</h2>
                <p>Não existem reservas aprovadas ou em utilização.</p>
            </div>
        `;
        return;
    }

    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Reservas para acompanhamento</h2>
            <p>Acompanhe as reservas aprovadas e as utilizações em andamento.</p>
        </div>

        <div class="lista-quiosques">
            ${reservasAtivas.map(r => `
                <article class="item-quiosque">
                    <div>
                        <h3>${escaparHTML(r.quiosqueNome)}</h3>

                        <p><strong>Associado:</strong>
                            ${escaparHTML(r.associado)}
                        </p>

                        <p><strong>Data:</strong>
                            ${escaparHTML(r.data.split("-").reverse().join("/"))}
                        </p>

                        <p><strong>Período:</strong>
                            ${escaparHTML(r.periodo)}
                        </p>

                        <p><strong>Pessoas:</strong>
                            ${r.quantidade}
                        </p>

                        <p><strong>Status:</strong>
                            ${escaparHTML(r.status)}
                        </p>

                        ${
                            r.status === "Aprovada"
                            ? `
                                <button class="botao-principal"
                                    onclick="registrarCheckIn(${r.id})">
                                    Registrar check-in
                                </button>
                            `
                            : `
                                <button class="botao-principal"
                                    onclick="registrarCheckOut(${r.id})">
                                    Registrar check-out
                                </button>
                            `
                        }
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}


function registrarCheckIn(id) {
    const reservas = obterReservas();

    const reserva = reservas.find(r => r.id === id);

    if (!reserva || reserva.status !== "Aprovada") {
        alert("Não foi possível realizar o check-in.");
        return;
    }

    const confirmar = confirm(
        `Deseja registrar o check-in de ${reserva.associado} no ${reserva.quiosqueNome}?`
    );

    if (!confirmar) {
        return;
    }

    reserva.status = "Em utilização";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    alert("Check-in registrado com sucesso!");

    renderizarOcupacao(
        document.getElementById("conteudoPerfil")
    );
}

function registrarCheckOut(id) {
    const reservas = obterReservas();

    const reserva = reservas.find(r => r.id === id);

    if (!reserva || reserva.status !== "Em utilização") {
        alert("Não foi possível realizar o check-out.");
        return;
    }

    const confirmar = confirm(
        `Deseja finalizar a utilização do ${reserva.quiosqueNome}?`
    );

    if (!confirmar) {
        return;
    }

    reserva.status = "Concluída";

    localStorage.setItem(
        "reservas",
        JSON.stringify(reservas)
    );

    alert("Check-out registrado com sucesso!");

    renderizarOcupacao(
        document.getElementById("conteudoPerfil")
    );
}
function consultarHistoricoAssociado() {
    const nome = document.getElementById("nomeHistoricoAssociado").value.trim();
    const resultado = document.getElementById("resultadoHistoricoAssociado");

    if (!nome) {
        resultado.innerHTML = `
            <div class="painel-boas-vindas">
                <p>Digite seu nome para consultar o histórico.</p>
            </div>
        `;
        return;
    }

    const reservas = obterReservas();

    const historico = reservas.filter(reserva =>
        (reserva.associado || "").toLowerCase() === nome.toLowerCase() &&
        ["Concluída", "Recusada", "Cancelada"].includes(reserva.status)
    );

    if (historico.length === 0) {
        resultado.innerHTML = `
            <div class="painel-boas-vindas">
                <p>Nenhuma reserva anterior encontrada para esse nome.</p>
            </div>
        `;
        return;
    }

    resultado.innerHTML = `
        <div class="lista-quiosques">
            ${historico.map(reserva => `
                <article class="item-quiosque">
                    <div>
                        <h3>${escaparHTML(reserva.quiosqueNome || "Quiosque não identificado")}</h3>
                        <p><strong>Data:</strong> ${escaparHTML(reserva.data)}</p>
                        <p><strong>Período:</strong> ${escaparHTML(reserva.periodo)}</p>
                        <p><strong>Pessoas:</strong> ${reserva.quantidade}</p>
                        <p><strong>Status:</strong> ${escaparHTML(reserva.status)}</p>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}
function renderizarHistoricoAssociado(conteudo) {
    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Consultar histórico</h2>
            <p>Informe seu nome para visualizar suas reservas anteriores.</p>

            <div class="campo">
                <label for="nomeHistoricoAssociado">Nome do associado</label>
                <input
                    type="text"
                    id="nomeHistoricoAssociado"
                    placeholder="Digite seu nome"
                >
            </div>

            <button class="botao-principal"
                onclick="consultarHistoricoAssociado()">
                Consultar histórico
            </button>
        </div>

        <div id="resultadoHistoricoAssociado"></div>
    `;
}

function renderizarHistorico(conteudo) {
    const reservas = obterReservas();

    const reservasHistorico = reservas.filter(r =>
        ["Concluída", "Recusada", "Cancelada"].includes(r.status)
    );

    if (reservasHistorico.length === 0) {
        conteudo.innerHTML = `
            <div class="painel-boas-vindas">
                <h2>Histórico de reservas</h2>
                <p>Nenhum registro encontrado no histórico até o momento.</p>
            </div>
        `;
        return;
    }

    conteudo.innerHTML = `
        <div class="painel-boas-vindas">
            <h2>Histórico de reservas (${reservasHistorico.length})</h2>
            <p>Consulte as solicitações finalizadas, recusadas ou canceladas.</p>
        </div>

        <div class="lista-quiosques">
            ${reservasHistorico.map(r => `
                <article class="item-quiosque">
                    <div>
                        <h3>${escaparHTML(r.quiosqueNome)}</h3>

                        <p>
                            <strong>Associado:</strong>
                            ${escaparHTML(r.associado)}
                        </p>

                        <p>
                            <strong>Data:</strong>
                            ${escaparHTML(r.data.split("-").reverse().join("/"))}
                        </p>

                        <p>
                            <strong>Período:</strong>
                            ${escaparHTML(r.periodo)}
                        </p>

                        <p>
                            <strong>Pessoas:</strong>
                            ${r.quantidade}
                        </p>

                        <p class="linha-status">
                            <strong>Status:</strong>
                            <span class="status-reserva status-${r.status.toLowerCase().replaceAll(" ", "-")}">
                                ${escaparHTML(r.status)}
                            </span>
                        </p>
                    </div>
                </article>
            `).join("")}
        </div>
    `;
}



