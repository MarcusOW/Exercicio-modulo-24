function Jogo(nome) {
    this.nome = nome;
}

function InfoJogo(nome, categorias, mundo, narrativa) {
    Jogo.call(this, nome);
    this.categorias = categorias;
    this.mundo = mundo;
    this.narrativa = narrativa;
}

function Platina(nome, numeroDeConquistas, conquistasSecretas, exigeMultiplayer, tempoDeJogo, dificuldade) {
    Jogo.call(this, nome);
    this.numeroDeConquistas = numeroDeConquistas;
    let _conquistasSecretas = conquistasSecretas;
    this.exigeMultiplayer = exigeMultiplayer;
    this.tempoDeJogo = tempoDeJogo;
    this.dificuldade = dificuldade;

    this.getConquistasSecretas = function() {
        return _conquistasSecretas;
    }

    this.setConquistasSecretas = function(conquistas) {
        if (typeof conquistas === 'number') {
            _conquistasSecretas = conquistas;
        }
    }
}

const jogo1 = new InfoJogo("Elden Ring", "RPG de ação, Soulslike", "mundo aberto", "fragmentada e interpretativa");
const platina1 = new Platina("Elden Ring", 6, 0, false, "100-120h", "moderada")

platina1.setConquistasSecretas(36);

console.log(jogo1);
console.log(platina1);
console.log(platina1.getConquistasSecretas());