"use strict";

// ================== IMPORTS ==================
import votar_para_index_html from "./votar_para_index_html.js";
import { adicionar_preferencias_usuario } from "./preferencias_do_usuario.js";
import mudar_textos from "./traduzir.js";

// ================== ELEMENTOS DO DOM ==================
const btn_voltar_ = document.querySelector("#btn_voltar_");
const nome_de_usuario = document.querySelector("#user_nome");
const email_user = document.querySelector("#email_user");
const input_id_usuario = document.querySelector("#input_id_usuario");

// ================== DADOS PADRÃO ==================
const usuario_padrao = {
    n_id_usuario: 1,
    s_nome_usuario: "BZD",
    s_email_usuario: "tarefAI@gmail.com",
    s_senha_usuario: "abcdefgh"
};

// ================== FUNÇÃO: VOLTAR PARA PÁGINA PRINCIPAL ==================
btn_voltar_?.addEventListener("click", votar_para_index_html);

// ================== FUNÇÃO: CARREGAR DADOS DO USUÁRIO ==================
const retornar_dados_usuario = () => {
    nome_de_usuario.value = usuario_padrao.s_nome_usuario;
    email_user.value = usuario_padrao.s_email_usuario;
    input_id_usuario.value = usuario_padrao.n_id_usuario;
    console.log("Dados do usuário carregados (padrão):", usuario_padrao);
};

// ================== INICIALIZAÇÃO ==================
document.addEventListener("DOMContentLoaded", () => {
    adicionar_preferencias_usuario(); // aplica tema e idioma
    retornar_dados_usuario();          // preenche campos com dados padrão
    mudar_textos(4);                   // aplica traduções
});