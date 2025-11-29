let contador = 0;
let clickPower = 1; // força do clique

const botao = document.getElementById("botao");
const texto = document.getElementById("contador");
const upgradeBtn = document.getElementById("upgrade");

botao.addEventListener("click", function () {
    contador += clickPower;
    texto.textContent = contador;
});

upgradeBtn.addEventListener("click", function () {
    if (contador >= 10) {   // preço do upgrade
        contador -= 10;     // desconta o custo
        clickPower++;       // aumenta o poder do clique
        texto.textContent = contador;
        upgradeBtn.textContent = `Upgrade (+1) - Custa 10`; 
    }
});
let cliques = 0;

// Upgrades
let upgrade1 = {
    nome: "Mão Rápida",
    custo: 50,
    multiplicador: 2
};

let upgrade2 = {
    nome: "Autoclicker",
    custo: 100,
    clicksPorSegundo: 1
};

// Estado dos upgrades
let upgrade1Comprado = false;
let upgrade2Comprado = false;

// Função para clicar
function clicar() {
    if (upgrade1Comprado) {
        cliques += upgrade1.multiplicador;
    } else {
        cliques += 1;
    }
    atualizarDisplay();
}

// Comprar upgrade
function comprarUpgrade(upgrade) {
    if (cliques >= upgrade.custo) {
        cliques -= upgrade.custo;
        if (upgrade === upgrade1) upgrade1Comprado = true;
        if (upgrade === upgrade2) {
            upgrade2Comprado = true;
            iniciarAutoclicker(upgrade.clicksPorSegundo);
        }
        atualizarDisplay();
    } else {
        alert("Não tens cliques suficientes!");
    }
}

// Autoclicker
function iniciarAutoclicker(cps) {
    setInterval(() => {
        cliques += cps;
        atualizarDisplay();
    }, 1000); // a cada segundo
}

// Atualizar display
function atualizarDisplay() {
    document.getElementById("contador").innerText = cliques;
}

// Exemplo de HTML
/*
<div id="contador">0</div>
<button onclick="clicar()">Clica!</button>
<button onclick="comprarUpgrade(upgrade1)">Comprar Mão Rápida (50 cliques)</button>
<button onclick="comprarUpgrade(upgrade2)">Comprar Autoclicker (100 cliques)</button>
*/
