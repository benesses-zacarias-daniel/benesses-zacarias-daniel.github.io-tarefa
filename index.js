"use strict";

import Tela_de_Configuracoes from "./tela_configuracoes.js";
import { adicionar_preferencias_ } from "./preferencias_do_usuario.js";
import exibir_ from "./metodos_media.js";
import mudar_textos from "./traduzir.js";

/* ================== INICIALIZAÇÃO ================== */
const tela_de_config = new Tela_de_Configuracoes();
tela_de_config.criar_tela_configuracoes();

/* ================== ELEMENTOS ================== */
const tela = document.querySelector(".tela_de_definicoes");
const area_tela_tarefai = document.querySelector(".area_tela_tarefai");
const btn_configuracoes = document.querySelector(".btn_configuracoes");
const tarefas_pendentes = document.querySelector("#tarefas_pendentes");
const tarefas_conluidas = document.querySelector("#tarefas_conluidas");
const btn_sair = document.querySelector(".btn_sair");
const delect_con = document.querySelector("#delect_con");
const delect_pend = document.querySelector("#delect_pend");
const img_delete_todas = [...document.querySelectorAll(".img_delete_todas")];
const input_tarefa = document.querySelector("#input_tarefa");
const btn_add_tarefa = document.querySelector("#btn_add_tarefa");
const control_exib = document.querySelector(".control_exib");
const control_exib_pend = document.querySelector(".control_exib_pend");

/* ================== SESSÃO ================== */
const dados_salvos_usuario = JSON.parse(localStorage.getItem("dados_salvos_usuario")) || {};
const sessao_ativa = localStorage.getItem("sessao_ativa");

if (!dados_salvos_usuario.n_id_usuario || !sessao_ativa) {
    location.replace("./login.html");
}

const { n_id_usuario } = dados_salvos_usuario;

/* ================== BANCO LOCAL ================== */
if (!localStorage.getItem("tarefas")) localStorage.setItem("tarefas", JSON.stringify([]));

/* ================== CONFIGURAÇÕES ================== */
const configuracoes = JSON.parse(localStorage.getItem("configuracoes"));
const { s_tema_configuracao = "claro" } = configuracoes || { s_tema_configuracao: "claro" };

/* ================== FUNÇÕES AUXILIARES ================== */
const salvarTarefas = (tarefas) => localStorage.setItem("tarefas", JSON.stringify(tarefas));
const obterTarefas = () => JSON.parse(localStorage.getItem("tarefas")) || [];
const login_redirecionar = () => { sessionStorage.clear(); location.replace("./login.html"); };
const ocultar = () => tela.classList.toggle("mostrar_ocultar");

const criarElemento = (tipo, props = {}, inner = "") => {
    const el = document.createElement(tipo);
    Object.assign(el, props);
    if (inner) el.innerHTML = inner;
    return el;
};

/* ================== CRUD ================== */
const concluirTarefa = (id) => {
    const tarefas = obterTarefas();
    const tarefa = tarefas.find(t => t.n_id_tarefa === id);
    if (tarefa) {
        tarefa.s_status_tarefa = "concluida";
        salvarTarefas(tarefas);
        carregarTarefas();
    }
};

const deletarTarefa = (id) => {
    let tarefas = obterTarefas();
    tarefas = tarefas.filter(t => t.n_id_tarefa !== id);
    salvarTarefas(tarefas);
    carregarTarefas();
};

const deletarTodas = (tipo) => {
    let tarefas = obterTarefas();
    if (tipo === "pendentes") {
        tarefas = tarefas.filter(t => !(t.n_id_usuario === n_id_usuario && t.s_status_tarefa === "pendente"));
    } else if (tipo === "concluidas") {
        tarefas = tarefas.filter(t => !(t.n_id_usuario === n_id_usuario && t.s_status_tarefa === "concluida"));
    }
    salvarTarefas(tarefas);
    carregarTarefas();
};

/* ================== FUNÇÃO DE ADICIONAR TAREFA ================== */
const control_tarefas = (titulo_tarefa) => {
    const valor = titulo_tarefa.trim();
    if (!valor) return; // evita tarefas vazias

    const tarefas = obterTarefas();

    const novaTarefa = {
        n_id_tarefa: Date.now(),        // ID único
        s_titulo_tarefa: valor,
        s_status_tarefa: "pendente",
        n_id_usuario                    // garante que será exibida
    };

    tarefas.push(novaTarefa);
    salvarTarefas(tarefas);

    carregarTarefas();

    input_tarefa.value = "";
    input_tarefa.focus();
};

/* ================== CARREGAR TAREFAS ================== */
const carregarTarefas = () => {
    tarefas_pendentes.innerHTML = "";
    tarefas_conluidas.innerHTML = "";
    const tarefas = obterTarefas().filter(t => t.n_id_usuario === n_id_usuario);

    tarefas.forEach(tarefa => {
        const div = criarElemento("div", { className: `nova_forma espacar ${tarefa.s_status_tarefa === "pendente" ? "borda_pen" : "borda_con"}` });
        const div1 = criarElemento("div", { className: "div_1 cursor_pointer" });
        const div2 = criarElemento("div", { className: "div_2 cursor_pointer" });

        const p = criarElemento("p", { id: tarefa.n_id_tarefa }, tarefa.s_titulo_tarefa);
        const imgCheck = criarElemento("img", {
            src: tarefa.s_status_tarefa === "pendente"
                ? (s_tema_configuracao !== "claro" ? "./tarefa_n_b.svg" : "./tarefa_n.svg")
                : (s_tema_configuracao !== "claro" ? "./tarefa_f_b.svg" : "./tarefa_f_p_q.svg")
        });
        const imgDelete = criarElemento("img", { src: s_tema_configuracao !== "claro" ? "./delete_forever.svg" : "" });

        div1.append(imgCheck, p);
        div2.appendChild(imgDelete);
        div.append(div1, div2);

        if (tarefa.s_status_tarefa === "pendente") tarefas_pendentes.appendChild(div);
        else tarefas_conluidas.appendChild(div);

        imgCheck.addEventListener("click", () => concluirTarefa(tarefa.n_id_tarefa));
        p.addEventListener("click", () => concluirTarefa(tarefa.n_id_tarefa));
        imgDelete.addEventListener("click", () => deletarTarefa(tarefa.n_id_tarefa));
    });
};

/* ================== EVENTOS ================== */
input_tarefa.addEventListener("input", () => {
    const valor = input_tarefa.value.trim();
    if (!valor) {
        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.remove("btn_desa_p");
            btn_add_tarefa.classList.remove("btn_desa");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
            btn_add_tarefa.classList.add("btn_desa_p");
        }
    } else {
        btn_add_tarefa.classList.remove("btn_desa");
        btn_add_tarefa.classList.remove("btn_desa_p");
    }
});

input_tarefa.addEventListener("keyup", (evt) => {
    if (evt.key === "Enter" && input_tarefa.value.trim()) {
        control_tarefas(input_tarefa.value.trim());
        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.add("btn_desa_p");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
        }
    }
    evt.preventDefault();
});

btn_add_tarefa.addEventListener("click", () => {
    if (btn_add_tarefa.classList.contains("btn_desa") || btn_add_tarefa.classList.contains("btn_desa_p")) {
        input_tarefa.focus();
    } else {
        control_tarefas(input_tarefa.value.trim());
        if (s_tema_configuracao !== "claro") {
            btn_add_tarefa.classList.add("btn_desa_p");
        } else {
            btn_add_tarefa.classList.add("btn_desa");
        }
    }
});

btn_configuracoes.addEventListener("click", (evt) => { evt.stopPropagation(); ocultar(); });
btn_sair.addEventListener("click", login_redirecionar);

delect_pend.addEventListener("click", () => deletarTodas("pendentes"));
delect_con.addEventListener("click", () => deletarTodas("concluidas"));

control_exib.addEventListener("click", (evt) => exibir_(evt, 0));
control_exib_pend.addEventListener("click", (evt) => exibir_(evt, 0));

area_tela_tarefai.addEventListener("click", (evt) => {
    evt.stopPropagation();
    if (tela.classList.contains("mostrar_ocultar")) ocultar();
});

/* ================== INICIALIZAÇÃO ================== */
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_();
    mudar_textos(0);
    carregarTarefas();
    input_tarefa.focus();
    if (s_tema_configuracao !== "claro") {
        img_delete_todas.map(img => img.setAttribute("src", "./delete_b.svg"));
    }
});