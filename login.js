"use strict";

/* ================== IMPORTS ================== */
import caixa_de_mens from "./caixa_mens.js";

/* ================== ELEMENTOS DO DOM ================== */
const input_usuario = document.querySelector("#input_usuario");
const input_senha = document.querySelector("#input_senha");
const btn_entrar = document.querySelector("#btn_entrar");

/* ================== CONFIGURAÇÃO INICIAL DO LOCALSTORAGE ================== */
if (!localStorage.getItem("usuarios")) {
    localStorage.setItem("usuarios", JSON.stringify([]));
}

if (!localStorage.getItem("configuracoes")) {
    localStorage.setItem("configuracoes", JSON.stringify({
        s_tema_configuracao: "claro",
        s_idioma_configuracao: "pt"
    }));
}

if (!localStorage.getItem("traducoes_")) {
    localStorage.setItem("traducoes_", JSON.stringify({}));
}

/* ================== CONFIG CAIXA DE MENSAGEM ================== */
const config = {
    titulo: "Boa Vindas",
    mens: "Bem-vindo ao TarefAI",
    tipo: 1,
    funcao_: () => { }
};

/* ================== REDIRECIONAMENTO ================== */
const ir_para_index = () => location.replace("index.html");

/* ================== LOGIN SIMPLIFICADO ================== */
const enviar_dados_login = () => {
    const val_usuario = input_usuario.value.trim();
    const val_senha = input_senha.value.trim();

    if (val_usuario !== "BZD" || val_senha.length < 8) {
        config.titulo = "Aviso";
        config.mens = "Usuário ou senha incorretos";
        config.tipo = 1;
        config.funcao_ = () => { input_senha.value = ""; };
        return caixa_de_mens.mostrar_caixa(config);
    }

    // Salva configurações padrão
    const configuracoes = {
        s_tema_configuracao: "claro",
        s_idioma_configuracao: "pt"
    };
    localStorage.setItem("configuracoes", JSON.stringify(configuracoes));

    // Redireciona
    ir_para_index();
};

/* ================== VERIFICAÇÃO DE CAMPOS ================== */
const verificar_ = () => {
    const val_usuario = input_usuario.value.trim();
    const val_senha = input_senha.value.trim();

    if (!val_usuario || !val_senha) {
        config.titulo = "Aviso";
        config.mens = "Nenhum campo deve estar vazio";
        config.tipo = 1;
        return caixa_de_mens.mostrar_caixa(config);
    }

    enviar_dados_login();
};

/* ================== EVENTOS ================== */
btn_entrar?.addEventListener("click", (evt) => {
    evt.preventDefault();
    verificar_();
});

input_senha?.addEventListener("keydown", (evt) => {
    if (evt.key === "Enter") {
        evt.preventDefault();
        verificar_();
    }
});