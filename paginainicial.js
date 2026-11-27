let imagemNaTela = document.getElementById("banner-img");
let fotoAtual = 1;

function passarFoto() {
  if (fotoAtual == 1) {
    imagemNaTela.src = "banner2.png";
    fotoAtual = 2;
  } else if (fotoAtual == 2) {
    imagemNaTela.src = "banner3.png";
    fotoAtual = 3;
  } else if (fotoAtual == 3) {
    imagemNaTela.src = "Moda Geek em Preto e Vermelho.png";
    fotoAtual = 1;
  }
}

setInterval(passarFoto, 2000);