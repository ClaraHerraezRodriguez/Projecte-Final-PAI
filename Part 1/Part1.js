
//COMPROVACIONS NECESSARIES PER LES FUNCIONS

let VALIDADORS = {};

let botoEsborrar = document.getElementById("btn-esborrar");

let campBloquejat = null;


function esDigit(c) {
  return c >= "0" && c <= "9";
}

function mostraEstat(id, missatge) {
  let camp = document.getElementById(id);
  let zonaError = document.getElementById("error-" + id);

  zonaError.textContent = missatge;
if (missatge !== "") {
    camp.classList.add("invalid");
    camp.classList.remove("valid");
} 
  else {
    camp.classList.remove("invalid");
    camp.classList.add("valid");

}
}

function validaCamp(id) {
  let missatge = VALIDADORS[id]();
  mostraEstat(id, missatge);
  return missatge === "";
}


function alSortirDelCamp(id, esdeveniment) {
  if (campBloquejat !== null && campBloquejat !== id) return;

 
  if (esdeveniment.relatedTarget === botoEsborrar) return;

  if (validaCamp(id)) {
    if (campBloquejat === id) campBloquejat = null;
  } else {
    campBloquejat = id;
    let camp = document.getElementById(id);
    setTimeout(function () { camp.focus(); }, 0);
  }
}

function connectaCamp(id, tipusEvent, abansDeValidar) {
  const camp = document.getElementById(id);

  camp.addEventListener("blur", function (e) {
    if (abansDeValidar) abansDeValidar(camp);
    alSortirDelCamp(id, e);
  });

  camp.addEventListener(tipusEvent, function () {
    const valid = validaCamp(id);
    if (valid && campBloquejat === id) campBloquejat = null;
  });
}

// NOM I COGNOMS

//PRIMERA LLETRA DEL NOM I COGNOM EN MAJÚSCULA I LA RESTA EN MINÚSCULA AMB UN ESPAI ENTRE ELS DOS
function majusNom(text) {
  let paraules = text.split(" ");
  let resultat = "";

  for (let i = 0; i < paraules.length; i++) {
    let paraula = paraules[i];

    if (paraula === "") {
      continue;
    }
    
    let paraulaFormatada = paraula[0].toUpperCase() + paraula.slice(1).toLowerCase();
    
    if (resultat !== "") {
      resultat = resultat + " ";
    }
    resultat = resultat + paraulaFormatada;
  }

  return resultat;
}


function validaNom() {
  let text = document.getElementById("nom").value;
  let paraules = text.split(" ");
  let numParaules = 0;

  for (let i = 0; i < paraules.length; i++) {
    if (paraules[i] !== "") {
      numParaules++;
    }
  }

  if (numParaules === 0) return "Escriu el teu nom i cognoms.";
  if (numParaules < 2) return "Escriu el nom i com a mínim un cognom.";

  for (let i = 0; i < text.length; i++) {
    if (esDigit(text[i])) {
      return "El nom no pot contenir números.";
    }
  }

  return "";
}

VALIDADORS.nom = validaNom;
connectaCamp("nom", "input", function (camp) {
  camp.value = majusNom(camp.value);  
});

//RANG D'EDATS

function validaEdat() {
  let valor = document.getElementById("edat").value;

 
  if (valor === "") {
    return "Selecciona el teu rang d'edat.";
  }

  return "";
}

VALIDADORS.edat = validaEdat;
connectaCamp("edat", "change");


// CODI POSTAL

function validaCodiPostal() {
  let valor = document.getElementById("cp").value;

  if (valor.length !== 5){

   return "El codi postal ha de tenir exactament 5 dígits.";
  }
  
  for (let i = 0; i < valor.length; i++) {
    if (!esDigit(valor[i])) {
      return "El codi postal només pot contenir dígits (0-9).";
    }
  }
  return "";
}

VALIDADORS.cp = validaCodiPostal;
connectaCamp("cp", "input");

// CORREU ELECTRÒNIC

function validaEmail() {
  let valor = document.getElementById("email").value;

  if (valor === "") return "Escriu el teu correu electrònic.";

  let numArroves = 0;
  let posArrova = -1;
  let hiHaEspai = false;

  
  for (let i = 0; i < valor.length; i++) {
    if (valor[i] === "@") {
      numArroves++;
      posArrova = i;
    }
    if (valor[i] === " ") {
      hiHaEspai = true;
    }
  }

  if (hiHaEspai) return "El correu no pot contenir espais.";
  if (numArroves === 0) return "Falta l'@ al correu.";
  if (numArroves > 1) return "El correu ha de tenir una sola @.";
  if (posArrova === 0) return "Falta el text abans de l'@.";

  
  let hiHaPunt = false;
  for (let i = posArrova + 1; i < valor.length; i++) {
    if (valor[i] === ".") {
      hiHaPunt = true;
    }
  }

  if (!hiHaPunt) return "Després de l'@ hi ha d'haver almenys un punt.";
  if (valor[posArrova + 1] === ".") return "El punt no pot anar just després de l'@.";
  if (valor[valor.length - 1] === ".") return "El correu no pot acabar en punt.";

  return "";
}

VALIDADORS.email = validaEmail;
connectaCamp("email", "input");








//COMPROVACIÓ DE LES DADES (NOM I COGNOM)

let formulari = document.getElementById("formulari");
let zonaComprovacio = document.getElementById("comprovacio");
let titolComprovacio = document.getElementById("titol-comprovacio");
let llistaComprovacio = document.getElementById("llista-comprovacio");

formulari.addEventListener("submit", function (e) {
  e.preventDefault();       
  campBloquejat = null;

  llistaComprovacio.innerHTML = "";
  let totBe = true;

  
  for (let id in VALIDADORS) {
    let missatge = VALIDADORS[id]();
    mostraEstat(id, missatge);

    
    let nomCamp = document.querySelector('label[for="' + id + '"]').textContent;

    let li = document.createElement("li");
    if (missatge === "") {
      li.textContent = nomCamp + ": correcte";
      li.className = "ok";
      console.log(nomCamp + ": correcte");
    } 
    else {
      li.textContent = nomCamp + ": " + missatge;
      li.className = "ko";
      console.log(nomCamp + ": ERROR -> " + missatge);
      totBe = false;
    }
    llistaComprovacio.appendChild(li);
  }

  
  if (totBe) {
    titolComprovacio.textContent = "Tot correcte";
    console.log("Formulari correcte");
  }
   else {
    titolComprovacio.textContent = "Hi ha camps amb errors";
    console.log("Formulari amb errors");
  }
  zonaComprovacio.hidden = false;
});