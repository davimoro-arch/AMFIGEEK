// Selecionar elementos do DOM
const btnAbrir = document.getElementById('btn-abrir');
const btnFechar = document.getElementById('btn-fechar');
const sacola = document.getElementById('sacola');
const overlay = document.getElementById('overlay');


// Função para abrir a sacola
function abrirSacola() {
  sacola.classList.add('aberto');
  overlay.classList.add('ativo');
}


// Função para fechar a sacola
function fecharSacola() {
  sacola.classList.remove('aberto');
  overlay.classList.remove('ativo');
}


// Eventos de clique
btnAbrir.addEventListener('click', abrirSacola);
btnFechar.addEventListener('click', fecharSacola);


// Fechar também ao clicar no fundo escurecido (overlay)
overlay.addEventListener('click', fecharSacola);