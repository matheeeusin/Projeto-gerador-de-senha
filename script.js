// ==============================
// GERADOR DE SENHAS
// ==============================

// Campo onde a senha será exibida
const campoSenha = document.getElementById("campo-senha");

// Botões
const aumentar = document.getElementById("aumentar");
const diminuir = document.getElementById("diminuir");
const copiar = document.getElementById("copiar");

// Texto que mostra o tamanho
const valor = document.getElementById("valor");

// Checkboxes
const maiusculas = document.getElementById("maiusculas");
const minusculas = document.getElementById("minusculas");
const numeros = document.getElementById("numeros");
const simbolos = document.getElementById("simbolos");

// Barra de força
const barra = document.getElementById("forca");
const textoForca = document.getElementById("texto-forca");

// Tamanho inicial
let tamanho = 12;

// Conjuntos de caracteres
const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numerosLista = "0123456789";
const simbolosLista = "!@#$%&*()_-+=?<>[]{}";

// ======================================
// GERA A SENHA
// ======================================

function gerarSenha(){

    let caracteres = "";

    if(maiusculas.checked){
        caracteres += letrasMaiusculas;
    }

    if(minusculas.checked){
        caracteres += letrasMinusculas;
    }

    if(numeros.checked){
        caracteres += numerosLista;
    }

    if(simbolos.checked){
        caracteres += simbolosLista;
    }

    if(caracteres.length === 0){

        campoSenha.value = "";

        return;

    }

    let senha = "";

    for(let i=0;i<tamanho;i++){

        let indice = Math.floor(Math.random()*caracteres.length);

        senha += caracteres[indice];

    }

    campoSenha.value = senha;

    atualizarForca();

}

// ======================================
// ATUALIZA TAMANHO
// ======================================

function atualizarValor(){

    valor.innerText = tamanho;

}

// ======================================
// FORÇA DA SENHA
// ======================================

function atualizarForca(){

    let pontos = 0;

    if(tamanho >=8)
        pontos++;

    if(tamanho >=12)
        pontos++;

    if(tamanho >=16)
        pontos++;

    if(maiusculas.checked)
        pontos++;

    if(minusculas.checked)
        pontos++;

    if(numeros.checked)
        pontos++;

    if(simbolos.checked)
        pontos++;

    if(pontos<=3){

        barra.style.width="30%";

        barra.style.background="#ff3b30";

        textoForca.innerText="Fraca";

    }

    else if(pontos<=5){

        barra.style.width="60%";

        barra.style.background="#ff9500";

        textoForca.innerText="Média";

    }

    else{

        barra.style.width="100%";

        barra.style.background="#34c759";

        textoForca.innerText="Muito Forte";

    }

}

// ======================================
// BOTÃO +
// ======================================

aumentar.addEventListener("click",()=>{

    if(tamanho<30){

        tamanho++;

        atualizarValor();

        gerarSenha();

    }

});

// ======================================
// BOTÃO -
// ======================================

diminuir.addEventListener("click",()=>{

    if(tamanho>4){

        tamanho--;

        atualizarValor();

        gerarSenha();

    }

});

// ======================================
// CHECKBOXES
// ======================================

maiusculas.addEventListener("change",gerarSenha);

minusculas.addEventListener("change",gerarSenha);

numeros.addEventListener("change",gerarSenha);

simbolos.addEventListener("change",gerarSenha);

// ======================================
// COPIAR SENHA
// ======================================

copiar.addEventListener("click",()=>{

    navigator.clipboard.writeText(campoSenha.value);

    copiar.innerText="✅ Copiado!";

    setTimeout(()=>{

        copiar.innerText="📋 Copiar";

    },2000);

});

// ======================================
// INICIAR
// ======================================

atualizarValor();

gerarSenha();