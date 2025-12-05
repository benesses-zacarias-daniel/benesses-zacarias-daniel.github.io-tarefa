"use strict";

/* ================== IMPORTS ================== */
import votar_para_index_html from "./votar_para_index_html.js";
import { adicionar_preferencias_usuario } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";
import exibir_ from "./metodos_media.js";

/* ================== ELEMENTOS DO DOM ================== */
const btn_voltar = document.querySelector("#btn_voltar_");
const ocultar_1 = document.querySelector("#ocultar_1");
const ocultar_2 = document.querySelector("#ocultar_2");

/* ================== CONFIGURAÇÕES ================== */
const configuracoes = JSON.parse(localStorage.getItem("configuracoes")) || {};
const { s_tema_configuracao = "claro", s_idioma_configuracao = "pt" } = configuracoes;

/* ================== INICIALIZAÇÃO ================== */
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_usuario();
    atualizar_icones_tema();
});

/* ================== FUNÇÕES DE TEMA ================== */
function atualizar_icones_tema() {
    if (ocultar_1) ocultar_1.src = s_tema_configuracao !== "claro" ? "./detalhes.svg" : "./detalhes_p.svg";
    if (ocultar_2) ocultar_2.src = s_tema_configuracao !== "claro" ? "./ocultar_b.svg" : "./ocultar_p.svg";
}

/* ================== EVENTOS DE CLIQUE ================== */
btn_voltar?.addEventListener("click", () => {
    votar_para_index_html(); // retorna para index
});
ocultar_1?.addEventListener("click", (evt) => {
    exibir_(evt, 1); // retorna para index
});
ocultar_2?.addEventListener("click", (evt) => {
    exibir_(evt, 1); // retorna para index
});

/* ================== FINAL ================== */
mudar_textos(3);