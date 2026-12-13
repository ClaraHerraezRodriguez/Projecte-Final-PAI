
//COMPROVACIONS NECESSARIES PER LES FUNCIONS

let VALIDADORS = {};

let botoEsborrar = document.getElementById("btn-esborrar");

let campBloquejat = null;

// ELEMENTS DEL FORMULARI I DE LES ZONES DE RESULTAT
let formulari = document.getElementById("formulari");
let zonaResum = document.getElementById("resum");
let llistaResum = document.getElementById("llista-resum");
let zonaComprovacio = document.getElementById("comprovacio");
let titolComprovacio = document.getElementById("titol-comprovacio");
let llistaComprovacio = document.getElementById("llista-comprovacio");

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

// CONTRASENYA

let signesEspecials = ["!", "@", "#", "$", "%", "&", "?"];

function esMajuscula(c) {
  return c >= "A" && c <= "Z" || "ÀÈÉÍÒÓÚÇ".indexOf(c) !== -1;
}

function esMinuscula(c) {
  return c >= "a" && c <= "z" || "àèéíòóúç·".indexOf(c) !== -1;
}

function esSigneEspecial(c) {
  for (let i = 0; i < signesEspecials.length; i++) {
    if (c === signesEspecials[i]) {
      return true;
    }
  }
  return false;
}

function validaContrasenya() {
  let valor = document.getElementById("pass").value;

  if (valor.length < 8) {
    return "La contrasenya ha de tenir com a mínim 8 caràcters.";
  }

  let teMajuscula = false;
  let teMinuscula = false;
  let numDigits = 0;
  let teEspecial = false;

  for (let i = 0; i < valor.length; i++) {
    let c = valor[i];
    if (esMajuscula(c)) teMajuscula = true;
    if (esMinuscula(c)) teMinuscula = true;
    if (esDigit(c)) numDigits++;
    if (esSigneEspecial(c)) teEspecial = true;
  }

  if (!teMajuscula) return "Falta almenys una lletra majúscula.";
  if (!teMinuscula) return "Falta almenys una lletra minúscula.";
  if (numDigits < 2) return "Calen com a mínim dos dígits (0-9).";
  if (!teEspecial) return "Falta almenys un signe especial (! @ # $ % & ?).";

  return "";
}

VALIDADORS.pass = validaContrasenya;
connectaCamp("pass", "input");


// SI ES CANVIA LA CONTRASENYA I LA CONFIRMACIÓ JA ESTAVA ESCRITA, ES TORNA A COMPROVAR
document.getElementById("pass").addEventListener("input", function () {
  if (document.getElementById("confirma").value !== "") {
    validaCamp("confirma");
  }
});

// CONFIRMA LA CONTRASENYA

function validaConfirma() {
  let pass = document.getElementById("pass").value;
  let confirma = document.getElementById("confirma").value;

  if (confirma === "") {
    return "Confirma la contrasenya.";
  }
  if (pass !== confirma) {
    return "Les contrasenyes no coincideixen.";
  }

  return "";
}

VALIDADORS.confirma = validaConfirma;
connectaCamp("confirma", "input");

// BOTONS MOSTRA / OCULTA CONTRASENYA

let botonsMostra = document.querySelectorAll(".mostra");

for (let i = 0; i < botonsMostra.length; i++) {
  botonsMostra[i].addEventListener("click", function () {
    let idDesti = this.getAttribute("data-target");
    let inputDesti = document.getElementById(idDesti);

    if (inputDesti.type === "password") {
      inputDesti.type = "text";
      this.textContent = "Oculta";
    } else {
      inputDesti.type = "password";
      this.textContent = "Mostra";
    }
  });
}

// POLÍTICA DE PRIVACITAT

function validaPrivacitat() {
  let check = document.getElementById("privacitat");

  if (!check.checked) {
    return "Has d'acceptar la política de privacitat per continuar.";
  }

  return "";
}

VALIDADORS.privacitat = validaPrivacitat;
connectaCamp("privacitat", "change");

// BOTÓ ESBORRAR (RESET)

formulari.addEventListener("reset", function () {
  campBloquejat = null;

  for (let id in VALIDADORS) {
    let camp = document.getElementById(id);
    let zonaError = document.getElementById("error-" + id);
    if (zonaError) zonaError.textContent = "";
    if (camp) {
      camp.classList.remove("valid");
      camp.classList.remove("invalid");
    }
  }

  let inputsClau = document.querySelectorAll('input[type="text"][id="pass"], input[type="text"][id="confirma"]');
  for (let i = 0; i < inputsClau.length; i++) {
    inputsClau[i].type = "password";
  }
  for (let i = 0; i < botonsMostra.length; i++) {
    botonsMostra[i].textContent = "Mostra";
  }

  llistaResum.innerHTML = "";
  zonaResum.hidden = true;

  llistaComprovacio.innerHTML = "";
  titolComprovacio.textContent = "";
  zonaComprovacio.classList.remove("amb-errors");
  zonaComprovacio.hidden = true;
});




//COMPROVACIÓ DE LES DADES 

function afegeixFilaResum(etiqueta, valor) {
  let dt = document.createElement("dt");
  dt.textContent = etiqueta;
  let dd = document.createElement("dd");
  dd.textContent = valor;
  llistaResum.appendChild(dt);
  llistaResum.appendChild(dd);
}

function mostraResum() {
  let select = document.getElementById("edat");

  llistaResum.innerHTML = "";
  afegeixFilaResum("Nom i cognoms", document.getElementById("nom").value);
  afegeixFilaResum("Rang d'edat", select.options[select.selectedIndex].textContent);
  afegeixFilaResum("Codi postal", document.getElementById("cp").value);
  afegeixFilaResum("Correu electrònic", document.getElementById("email").value);
  afegeixFilaResum("Política de privacitat", "Acceptada");

  zonaResum.hidden = false;
}
//COMPROVACIÓ DE LES DADES AL ENVIAR

formulari.addEventListener("submit", function (e) {
  e.preventDefault();       
  campBloquejat = null;
  
 let campNom = document.getElementById("nom");
  campNom.value = majusNom(campNom.value);


  llistaComprovacio.innerHTML = "";
  let totBe = true;

  
  for (let id in VALIDADORS) {
    let missatge = VALIDADORS[id]();
    mostraEstat(id, missatge);

    let nomCamp = document.querySelector('label[for="' + id + '"]').textContent;
    if (id === "privacitat") nomCamp = "Política de privacitat";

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
    // Tot correcte: només es mostra el resum, sense la llista de comprovació
    titolComprovacio.textContent = "";
    llistaComprovacio.innerHTML = "";
    zonaComprovacio.classList.remove("amb-errors");
    zonaComprovacio.hidden = true;
    mostraResum();
    zonaResum.scrollIntoView({ behavior: "smooth", block: "nearest" });
    console.log("Formulari correcte");
  }
  else {
    // Hi ha errors: es mostra la llista de comprovació i s'oculta el resum
    titolComprovacio.textContent = "Hi ha camps amb errors";
    zonaComprovacio.classList.add("amb-errors");
    zonaComprovacio.hidden = false;
    llistaResum.innerHTML = "";
    zonaResum.hidden = true;
    zonaComprovacio.scrollIntoView({ behavior: "smooth", block: "nearest" });
    console.log("Formulari amb errors");
  }
});