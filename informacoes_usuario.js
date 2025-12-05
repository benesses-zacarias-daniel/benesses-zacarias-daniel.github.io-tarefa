"use strict";

// ================== IMPORTS ==================
import votar_para_index_html from "./votar_para_index_html.js";
import Tela_Detalhes_Usuario from "./tela_detalhes_usuario.js";
import { adicionar_pref_usuarios_info } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";

// ================== INICIALIZAÇÃO DA TELA ==================
const tela_detalhes_usuario = new Tela_Detalhes_Usuario();
tela_detalhes_usuario.criarTelaDetalhes();

// ================== ELEMENTOS DO DOM ==================
const area_tela_tarefai = document.querySelector(".area_tela_tarefai");
const area_tela_detalhes = document.querySelector(".area_tela_detalhes");
const btn_voltar_ = document.querySelector("#btn_voltar_");
const tarefas_concluidas = document.querySelector(".tarefas_concluidas");
const tarefas_pendentes = document.querySelector(".tarefas_pendentes");
const total_tarefas = document.querySelector(".total_tarefas");

// ================== CONTADOR DE TAREFAS ==================
if (!localStorage.getItem("tarefas")) {
    localStorage.setItem("tarefas", JSON.stringify([]));
}

const actualizar_contador = () => {
    const tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

    const tarefas_p = tarefas.filter(t => t.s_status_tarefa === "pendente");
    const tarefas_c = tarefas.filter(t => t.s_status_tarefa === "concluida");

    tarefas_pendentes && (tarefas_pendentes.innerHTML = tarefas_p.length);
    tarefas_concluidas && (tarefas_concluidas.innerHTML = tarefas_c.length);
    total_tarefas && (total_tarefas.innerHTML = tarefas.length);

    const contador_salvo = {
        tarefas_concluidas: tarefas_c.length,
        tarefas_pendentes: tarefas_p.length,
        total_tarefas: tarefas.length
    };

    localStorage.setItem("contadores_", JSON.stringify(contador_salvo));
};

actualizar_contador();

// ================== FUNÇÃO PARA OCULTAR DETALHES ==================
const oculta_detalhes = (tipo_ocult, evt) => {
    evt.stopPropagation();

    if (tipo_ocult === 0) {
        tela_detalhes_usuario.ocultarVer();
    } else if (tipo_ocult === 1) {
        if (area_tela_detalhes?.classList.contains("mostrar_ocultar")) {
            tela_detalhes_usuario.ocultarVer();
        }
    }
};

// ================== EVENTOS ==================
document.addEventListener("DOMContentLoaded", () => {
    mudar_textos(1);
    adicionar_pref_usuarios_info();
});

btn_voltar_?.addEventListener("click", votar_para_index_html);
area_tela_tarefai?.addEventListener("click", (evt) => oculta_detalhes(1, evt));