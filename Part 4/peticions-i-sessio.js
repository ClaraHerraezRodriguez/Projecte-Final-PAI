// PANTALLES, COMPTES D'USUARI I PETICIONS DE LA WEB
// ES FAN SERVIR LES FUNCIONS I LES DADES DE script.js (residus, CONTENIDORS, carregaCSV...)
// ORDRE DEL FITXER: 1) SESSIÓ I COMPTES  2) NAVEGACIÓ ENTRE PANTALLES  3) PROPOSTA  4) ADMINISTRACIÓ  5) FITXERS


// =====================================================================
// 1) SESSIÓ I COMPTES: REGISTRE D'USUARIS I INICI DE SESSIÓ (USUARIS I ADMINISTRADOR)
// ELS FORMULARIS SEGUEIXEN L'ESTRUCTURA DE LA PART 1: UN OBJECTE DE VALIDADORS PER FORMULARI,
// mostraEstat(), validaCamp(), connectaCamp() I ELS BOTONS MOSTRA / OCULTA.
// =====================================================================


// ADMINISTRADOR PROVISIONAL (NOMÉS PER A LA DEMOSTRACIÓ)
// LA CONTRASENYA NO ES GUARDA EN TEXT: NOMÉS EL SEU HASH.
// PER CANVIAR-LA, OBRE LA CONSOLA DEL NAVEGADOR (F12) I EXECUTA:
//    calculaHash("LaTevaContrasenya", ADMIN.sal).then(console.log)
// DESPRÉS ENGANXA EL RESULTAT A "hash".
const ADMIN = {
  usuari: "admin",
  sal: "pai-residus-admin-2026",
  hash: "4be58d9f4d62f852abee06b3c337d471e9c08ebcf463b47de10be130be065a67"
};


// CONTRASENYES: HASH AMB PBKDF2 (NO ES GUARDEN MAI EN TEXT)

const ITERACIONS_HASH = 100000;
const codificador = new TextEncoder();

function aHex(bytes) {
  return Array.from(new Uint8Array(bytes)).map(function (b) {
    return b.toString(16).padStart(2, "0");
  }).join("");
}

function criptografiaDisponible() {
  return !!(window.crypto && window.crypto.subtle);
}

// CALCULA EL HASH D'UNA CONTRASENYA AMB UNA SAL
async function calculaHash(contrasenya, sal) {
  let clau = await crypto.subtle.importKey("raw", codificador.encode(contrasenya), "PBKDF2", false, ["deriveBits"]);
  let bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: codificador.encode(sal), iterations: ITERACIONS_HASH, hash: "SHA-256" },
    clau,
    256
  );
  return aHex(bits);
}

// SAL ALEATÒRIA PER A CADA USUARI NOU
function creaSal() {
  let bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return aHex(bytes);
}


// USUARIS I SESSIONS
// ELS USUARIS ES GUARDEN A localStorage: { correu, nom, sal, hash, data }
// LA SESSIÓ ES GUARDA A sessionStorage, ES TANCA AL TANCAR LA PESTANYA

const CLAU_USUARIS = "usuarisResidus";
const CLAU_SESSIO_USUARI = "sessioUsuari";
const CLAU_SESSIO_ADMIN = "sessioAdmin";

function llegeixUsuaris() {
  try {
    let dades = JSON.parse(localStorage.getItem(CLAU_USUARIS) || "[]");
    return Array.isArray(dades) ? dades : [];
  } catch (error) {
    return [];
  }
}

function desaUsuaris(llista) {
  try {
    localStorage.setItem(CLAU_USUARIS, JSON.stringify(llista));
    return true;
  } catch (error) {
    return false;
  }
}

function normalitzaCorreu(correu) {
  return correu.trim().toLowerCase();
}

function cercaUsuari(correu) {
  let clau = normalitzaCorreu(correu || "");
  return llegeixUsuaris().find(function (u) { return u.correu === clau; }) || null;
}

function llegeixSessio(clau) {
  try {
    return sessionStorage.getItem(clau);
  } catch (error) {
    return null;
  }
}

function desaSessio(clau, valor) {
  try {
    if (valor === null) sessionStorage.removeItem(clau);
    else sessionStorage.setItem(clau, valor);
  } catch (error) {
    // SENSE sessionStorage NO ES POT MANTENIR LA SESSIÓ
  }
}

// USUARI QUE HA INICIAT SESSIÓ (O null)
function usuariActual() {
  let correu = llegeixSessio(CLAU_SESSIO_USUARI);
  return correu ? cercaUsuari(correu) : null;
}

function esAdmin() {
  return llegeixSessio(CLAU_SESSIO_ADMIN) === "1";
}


// VALIDACIÓ DELS FORMULARIS (MATEIXA ESTRUCTURA QUE LA PART 1)

const VALIDADORS_REGISTRE = {};
const VALIDADORS_ENTRA = {};
const VALIDADORS_ADMIN = {};

let campBloquejat = null;

function esDigit(c) {
  return c >= "0" && c <= "9";
}

function esMajuscula(c) {
  return c >= "A" && c <= "Z" || "ÀÈÉÍÒÓÚÇ".indexOf(c) !== -1;
}

function esMinuscula(c) {
  return c >= "a" && c <= "z" || "àèéíòóúç·".indexOf(c) !== -1;
}

const SIGNES_ESPECIALS = ["!", "@", "#", "$", "%", "&", "?"];

function esSigneEspecial(c) {
  for (let i = 0; i < SIGNES_ESPECIALS.length; i++) {
    if (c === SIGNES_ESPECIALS[i]) return true;
  }
  return false;
}

// MOSTRA L'ERROR D'UN CAMP I EL MARCA COM A VÀLID O INVÀLID
function mostraEstat(id, missatge) {
  let camp = document.getElementById(id);
  let zonaError = document.getElementById("error-" + id);

  zonaError.textContent = missatge;
  if (missatge !== "") {
    camp.classList.add("invalid");
    camp.classList.remove("valid");
  } else {
    camp.classList.remove("invalid");
    camp.classList.add("valid");
  }
}

function validaCamp(validadors, id) {
  let missatge = validadors[id]();
  mostraEstat(id, missatge);
  return missatge === "";
}

// COMPROVA TOTS ELS CAMPS D'UN FORMULARI. RETORNA true SI SÓN TOTS CORRECTES
function validaFormulari(validadors) {
  let totBe = true;
  for (let id in validadors) {
    if (!validaCamp(validadors, id)) totBe = false;
  }
  return totBe;
}

// AL SORTIR D'UN CAMP INCORRECTE (NOMÉS ELS FORMULARIS AMB bloqueja), ES TORNA AL CAMP FINS QUE ES CORREGEIX
function alSortirDelCamp(validadors, id, esdeveniment) {
  if (campBloquejat !== null && campBloquejat !== id) return;

  // SI L'USUARI VA A UN BOTÓ (ESBORRAR, MOSTRA, ENVIAR...) NO ES BLOQUEJA
  let destinacio = esdeveniment.relatedTarget;
  if (destinacio && destinacio.tagName === "BUTTON") return;

  if (validaCamp(validadors, id)) {
    if (campBloquejat === id) campBloquejat = null;
  } else {
    campBloquejat = id;
    let camp = document.getElementById(id);
    setTimeout(function () { camp.focus(); }, 0);
  }
}

function connectaCamp(validadors, id, tipusEvent, abansDeValidar, bloqueja) {
  const camp = document.getElementById(id);

  camp.addEventListener("blur", function (e) {
    if (abansDeValidar) abansDeValidar(camp);
    if (bloqueja) {
      alSortirDelCamp(validadors, id, e);
    } else if (camp.value !== "" || camp.type === "checkbox") {
      validaCamp(validadors, id);
    }
  });

  camp.addEventListener(tipusEvent, function () {
    const valid = validaCamp(validadors, id);
    if (valid && campBloquejat === id) campBloquejat = null;
  });
}

// DEIXA UN FORMULARI COM AL PRINCIPI: SENSE ERRORS, SENSE CLASSES I AMB LES CONTRASENYES AMAGADES
function reiniciaFormulari(validadors, formulari) {
  campBloquejat = null;

  for (let id in validadors) {
    let camp = document.getElementById(id);
    let zonaError = document.getElementById("error-" + id);
    if (zonaError) zonaError.textContent = "";
    if (camp) {
      camp.classList.remove("valid");
      camp.classList.remove("invalid");
    }
  }

  let botons = formulari.querySelectorAll(".mostra");
  for (let i = 0; i < botons.length; i++) {
    document.getElementById(botons[i].getAttribute("data-target")).type = "password";
    botons[i].textContent = "Mostra";
  }
}

function mostraMissatge(id, text, tipus) {
  let element = document.getElementById(id);
  element.textContent = text;
  element.className = "missatge " + tipus;
}


// VALIDACIONS DE CADA TIPUS DE CAMP (MATEIXES REGLES QUE LA PART 1)

// PRIMERA LLETRA DEL NOM I COGNOM EN MAJÚSCULA I LA RESTA EN MINÚSCULA AMB UN ESPAI ENTRE ELS DOS
function majusNom(text) {
  let paraules = text.split(" ");
  let resultat = "";

  for (let i = 0; i < paraules.length; i++) {
    let paraula = paraules[i];
    if (paraula === "") continue;

    if (resultat !== "") resultat = resultat + " ";
    resultat = resultat + paraula[0].toUpperCase() + paraula.slice(1).toLowerCase();
  }
  return resultat;
}

function validaNomText(text) {
  let paraules = text.split(" ");
  let numParaules = 0;

  for (let i = 0; i < paraules.length; i++) {
    if (paraules[i] !== "") numParaules++;
  }

  if (numParaules === 0) return "Escriu el teu nom i cognoms.";
  if (numParaules < 2) return "Escriu el nom i com a mínim un cognom.";

  for (let i = 0; i < text.length; i++) {
    if (esDigit(text[i])) return "El nom no pot contenir números.";
  }
  return "";
}

function validaCorreuText(valor) {
  if (valor === "") return "Escriu el teu correu electrònic.";

  let numArroves = 0;
  let posArrova = -1;
  let hiHaEspai = false;

  for (let i = 0; i < valor.length; i++) {
    if (valor[i] === "@") {
      numArroves++;
      posArrova = i;
    }
    if (valor[i] === " ") hiHaEspai = true;
  }

  if (hiHaEspai) return "El correu no pot contenir espais.";
  if (numArroves === 0) return "Falta l'@ al correu.";
  if (numArroves > 1) return "El correu ha de tenir una sola @.";
  if (posArrova === 0) return "Falta el text abans de l'@.";

  let hiHaPunt = false;
  for (let i = posArrova + 1; i < valor.length; i++) {
    if (valor[i] === ".") hiHaPunt = true;
  }

  if (!hiHaPunt) return "Després de l'@ hi ha d'haver almenys un punt.";
  if (valor[posArrova + 1] === ".") return "El punt no pot anar just després de l'@.";
  if (valor[valor.length - 1] === ".") return "El correu no pot acabar en punt.";
  return "";
}

function validaContrasenyaText(valor) {
  if (valor.length < 8) return "La contrasenya ha de tenir com a mínim 8 caràcters.";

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

function valor(id) {
  return document.getElementById(id).value;
}


// FORMULARI DE REGISTRE

VALIDADORS_REGISTRE["r-nom"] = function () { return validaNomText(valor("r-nom")); };
connectaCamp(VALIDADORS_REGISTRE, "r-nom", "input", function (camp) {
  camp.value = majusNom(camp.value);
}, true);

VALIDADORS_REGISTRE["r-correu"] = function () { return validaCorreuText(valor("r-correu")); };
connectaCamp(VALIDADORS_REGISTRE, "r-correu", "input", null, true);

VALIDADORS_REGISTRE["r-pass"] = function () { return validaContrasenyaText(valor("r-pass")); };
connectaCamp(VALIDADORS_REGISTRE, "r-pass", "input", null, true);

// SI ES CANVIA LA CONTRASENYA I LA CONFIRMACIÓ JA ESTAVA ESCRITA, ES TORNA A COMPROVAR
document.getElementById("r-pass").addEventListener("input", function () {
  if (valor("r-confirma") !== "") validaCamp(VALIDADORS_REGISTRE, "r-confirma");
});

VALIDADORS_REGISTRE["r-confirma"] = function () {
  if (valor("r-confirma") === "") return "Confirma la contrasenya.";
  if (valor("r-pass") !== valor("r-confirma")) return "Les contrasenyes no coincideixen.";
  return "";
};
connectaCamp(VALIDADORS_REGISTRE, "r-confirma", "input", null, true);

VALIDADORS_REGISTRE["r-privacitat"] = function () {
  if (!document.getElementById("r-privacitat").checked) {
    return "Has d'acceptar la política de privacitat per continuar.";
  }
  return "";
};
connectaCamp(VALIDADORS_REGISTRE, "r-privacitat", "change", null, false);

const formulariRegistre = document.getElementById("formulari-registre");

formulariRegistre.addEventListener("reset", function () {
  reiniciaFormulari(VALIDADORS_REGISTRE, formulariRegistre);
  mostraMissatge("r-missatge", "", "");
});

formulariRegistre.addEventListener("submit", async function (e) {
  e.preventDefault();
  campBloquejat = null;

  let campNom = document.getElementById("r-nom");
  campNom.value = majusNom(campNom.value);

  if (!validaFormulari(VALIDADORS_REGISTRE)) {
    mostraMissatge("r-missatge", "Revisa els camps marcats en vermell.", "error");
    return;
  }
  if (!criptografiaDisponible()) {
    mostraMissatge("r-missatge", "Aquest navegador no permet crear comptes en aquest context (cal HTTPS o localhost).", "error");
    return;
  }

  let correu = normalitzaCorreu(valor("r-correu"));
  if (cercaUsuari(correu)) {
    mostraEstat("r-correu", "Aquest correu ja està registrat. Inicia sessió.");
    mostraMissatge("r-missatge", "Revisa els camps marcats en vermell.", "error");
    return;
  }

  let sal = creaSal();
  let hash = await calculaHash(valor("r-pass"), sal);

  let usuaris = llegeixUsuaris();
  usuaris.push({ correu: correu, nom: campNom.value, sal: sal, hash: hash, data: Date.now() });
  if (!desaUsuaris(usuaris)) {
    mostraMissatge("r-missatge", "No s'ha pogut crear el compte: el navegador no permet l'emmagatzematge local.", "error");
    return;
  }

  // EL COMPTE ES CREA I ES INICIA LA SESSIÓ DIRECTAMENT
  desaSessio(CLAU_SESSIO_USUARI, correu);
  formulariRegistre.reset();
  mostraPestanyaAcces("entra");
  mostraVista();
});


// FORMULARI D'INICI DE SESSIÓ DELS USUARIS

VALIDADORS_ENTRA["e-correu"] = function () {
  return valor("e-correu").trim() === "" ? "Escriu el teu correu electrònic." : "";
};
connectaCamp(VALIDADORS_ENTRA, "e-correu", "input", null, false);

VALIDADORS_ENTRA["e-pass"] = function () {
  return valor("e-pass") === "" ? "Escriu la teva contrasenya." : "";
};
connectaCamp(VALIDADORS_ENTRA, "e-pass", "input", null, false);

const formulariEntra = document.getElementById("formulari-entra");

formulariEntra.addEventListener("reset", function () {
  reiniciaFormulari(VALIDADORS_ENTRA, formulariEntra);
  mostraMissatge("e-missatge", "", "");
});

formulariEntra.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validaFormulari(VALIDADORS_ENTRA)) {
    mostraMissatge("e-missatge", "Omple els dos camps.", "error");
    return;
  }
  if (!criptografiaDisponible()) {
    mostraMissatge("e-missatge", "Aquest navegador no permet iniciar sessió en aquest context (cal HTTPS o localhost).", "error");
    return;
  }

  let usuari = cercaUsuari(valor("e-correu"));
  // EL HASH ES CALCULA SEMPRE (TAMBÉ SI EL CORREU NO EXISTEIX) PERQUÈ EL TEMPS SIGUI SEMBLANT
  let hash = await calculaHash(valor("e-pass"), usuari ? usuari.sal : "sal-inexistent");

  if (!usuari || hash !== usuari.hash) {
    mostraMissatge("e-missatge", "Correu o contrasenya incorrectes.", "error");
    return;
  }

  desaSessio(CLAU_SESSIO_USUARI, usuari.correu);
  formulariEntra.reset();
  mostraVista();
});


// FORMULARI D'INICI DE SESSIÓ DE L'ADMINISTRADOR

VALIDADORS_ADMIN["a-usuari"] = function () {
  return valor("a-usuari").trim() === "" ? "Escriu l'usuari." : "";
};
connectaCamp(VALIDADORS_ADMIN, "a-usuari", "input", null, false);

VALIDADORS_ADMIN["a-pass"] = function () {
  return valor("a-pass") === "" ? "Escriu la contrasenya." : "";
};
connectaCamp(VALIDADORS_ADMIN, "a-pass", "input", null, false);

const formulariAdmin = document.getElementById("formulari-admin");

formulariAdmin.addEventListener("reset", function () {
  reiniciaFormulari(VALIDADORS_ADMIN, formulariAdmin);
  mostraMissatge("a-missatge", "", "");
});

formulariAdmin.addEventListener("submit", async function (e) {
  e.preventDefault();

  if (!validaFormulari(VALIDADORS_ADMIN)) {
    mostraMissatge("a-missatge", "Omple els dos camps.", "error");
    return;
  }
  if (!criptografiaDisponible()) {
    mostraMissatge("a-missatge", "Aquest navegador no permet iniciar sessió en aquest context (cal HTTPS o localhost).", "error");
    return;
  }

  let hash = await calculaHash(valor("a-pass"), ADMIN.sal);
  if (valor("a-usuari").trim() !== ADMIN.usuari || hash !== ADMIN.hash) {
    mostraMissatge("a-missatge", "Usuari o contrasenya incorrectes.", "error");
    return;
  }

  desaSessio(CLAU_SESSIO_ADMIN, "1");
  formulariAdmin.reset();
  mostraVista();
  actualitzaInsigniaMenu();
});


// BOTONS MOSTRA / OCULTA CONTRASENYA (DE TOTS ELS FORMULARIS)

let botonsMostra = document.querySelectorAll(".mostra");

for (let i = 0; i < botonsMostra.length; i++) {
  botonsMostra[i].addEventListener("click", function () {
    let inputDesti = document.getElementById(this.getAttribute("data-target"));

    if (inputDesti.type === "password") {
      inputDesti.type = "text";
      this.textContent = "Oculta";
    } else {
      inputDesti.type = "password";
      this.textContent = "Mostra";
    }
  });
}


// PESTANYES "INICIA SESSIÓ" / "CREA UN COMPTE"

function mostraPestanyaAcces(nom) {
  formulariEntra.hidden = (nom !== "entra");
  formulariRegistre.hidden = (nom !== "registre");

  let pestanyes = document.querySelectorAll("[data-pestanya]");
  for (let i = 0; i < pestanyes.length; i++) {
    let activa = pestanyes[i].getAttribute("data-pestanya") === nom;
    pestanyes[i].classList.toggle("activa", activa);
    pestanyes[i].setAttribute("aria-selected", activa ? "true" : "false");
  }
}

document.querySelector(".pestanyes").addEventListener("click", function (e) {
  let boto = e.target.closest("[data-pestanya]");
  if (boto) mostraPestanyaAcces(boto.getAttribute("data-pestanya"));
});


// TANCAR SESSIÓ

document.getElementById("surt-usuari").addEventListener("click", function () {
  desaSessio(CLAU_SESSIO_USUARI, null);
  document.getElementById("formulari-proposta").reset();
  mostraVista();
});

document.getElementById("surt-admin").addEventListener("click", function () {
  desaSessio(CLAU_SESSIO_ADMIN, null);
  mostraVista();
  actualitzaInsigniaMenu();
});

// =====================================================================
// 2) NAVEGACIÓ ENTRE PANTALLES, 3) PROPOSTA I 4) ADMINISTRACIÓ
// =====================================================================


// NAVEGACIÓ ENTRE PANTALLES

// TEXT QUE ES MOSTRA SOTA EL TÍTOL A CADA PANTALLA
const SUBTITOLS = {
  cerca: "Escriu un objecte i t'indiquem on has de llençar-lo.",
  proposta: "Falta un objecte? Proposa'l i un administrador el revisarà.",
  admin: "Revisa les peticions i actualitza la base de dades."
};

// MOSTRA LA PANTALLA INDICADA A L'ADREÇA (#cerca, #proposta O #admin)
function mostraVista() {
  let nom = location.hash.slice(1);
  if (!(nom in SUBTITOLS)) nom = "cerca";

  for (let vista in SUBTITOLS) {
    document.getElementById("vista-" + vista).hidden = (vista !== nom);
  }

  let enllacos = document.querySelectorAll(".menu a");
  for (let i = 0; i < enllacos.length; i++) {
    let activa = enllacos[i].getAttribute("href") === "#" + nom;
    enllacos[i].classList.toggle("activa", activa);
    if (activa) enllacos[i].setAttribute("aria-current", "page");
    else enllacos[i].removeAttribute("aria-current");
  }

  document.getElementById("subtitol").textContent = SUBTITOLS[nom];

  if (nom === "proposta") pintaProposta();
  if (nom === "admin") pintaAccesAdmin();
  window.scrollTo(0, 0);
}

// S'OBRE LA PANTALLA DE PROPOSTA AMB EL NOM JA ESCRIT (S'US DES DE LA CERCA)
function obreProposta(nom) {
  document.getElementById("p-objecte").value = nom;
  location.hash = "#proposta";
  mostraVista();
  // SI NO HI HA SESSIÓ, ES MOSTRA L'ACCÉS; EL NOM ESCRIT ES CONSERVA PER QUAN L'USUARI HI ENTRI
  if (usuariActual()) document.getElementById("p-contenidor").focus();
  else document.getElementById("e-correu").focus();
}

window.addEventListener("hashchange", mostraVista);


// FUNCIONS COMUNES

const ETIQUETES_ESTAT = { pendent: "Pendent", acceptada: "Acceptada", rebutjada: "Rebutjada" };

function nomContenidor(clau) {
  let info = CONTENIDORS[clau];
  return info ? info.icona + " " + info.nom : clau;
}

function formataData(ms) {
  return new Date(ms).toLocaleDateString("ca", { day: "numeric", month: "short" });
}

// INSÍGNIA AMB EL NOMBRE DE PETICIONS PENDENTS AL MENÚ
function actualitzaInsigniaMenu() {
  let pendents = llegeixPeticions().filter(function (p) { return p.estat === "pendent"; }).length;
  let insignia = document.getElementById("menu-pendents");
  insignia.textContent = pendents;
  insignia.hidden = (pendents === 0 || !esAdmin());
}

// CREA UN ELEMENT DE LLISTA AMB EL NOM, EL CONTENIDOR I L'ESTAT D'UNA PETICIÓ
// NOM I CORREU DE QUI HA FET LA PETICIÓ (LES PETICIONS ANTIGUES NO TENIEN USUARI)
function textAutor(p) {
  let usuari = p.usuari ? cercaUsuari(p.usuari) : null;
  return usuari ? usuari.nom + " (" + usuari.correu + ")" : "usuari desconegut";
}

function creaFilaPeticio(p, mostraAutor) {
  let li = document.createElement("li");

  let text = document.createElement("span");
  let nom = document.createElement("strong");
  nom.textContent = p.objecte;
  let detall = document.createElement("span");
  detall.className = "detall-peticio";
  detall.textContent = " → " + nomContenidor(p.contenidor) + " · " + formataData(p.data) +
    (mostraAutor ? " · per " + textAutor(p) : "");
  text.append(nom, detall);

  let estat = document.createElement("span");
  estat.className = "estat-peticio " + p.estat;
  estat.textContent = ETIQUETES_ESTAT[p.estat] || p.estat;

  li.append(text, estat);
  return li;
}

function buidaMissatgeLlista(llista, text) {
  let li = document.createElement("li");
  li.className = "llista-buida";
  li.textContent = text;
  llista.appendChild(li);
}


// PANTALLA 2: PROPOSTA D'UN OBJECTE NOU

const formulariProposta = document.getElementById("formulari-proposta");
const missatgeProposta = document.getElementById("p-missatge");

function ompleContenidorsProposta() {
  let select = document.getElementById("p-contenidor");
  for (let clau in CONTENIDORS) {
    let opcio = document.createElement("option");
    opcio.value = clau;
    opcio.textContent = CONTENIDORS[clau].icona + " " + CONTENIDORS[clau].nom + " — " + CONTENIDORS[clau].descripcio;
    select.appendChild(opcio);
  }
}

function mostraMissatgeProposta(text, tipus) {
  missatgeProposta.textContent = text;
  missatgeProposta.className = "missatge " + tipus;
}

// DEIXA EL TEXT AMB ELS ESPAIS NETS (SENSE ESPAIS DUPLICATS NI SALTS DE LÍNIA)
function netejaText(text) {
  return text.replace(/\s+/g, " ").trim();
}

// RETORNA EL MISSATGE D'ERROR O "" SI LA PROPOSTA ÉS CORRECTA
function validaProposta(objecte, contenidor) {
  if (objecte === "") return "Escriu el nom de l'objecte.";
  if (objecte.length < 2) return "El nom de l'objecte és massa curt.";
  if (contenidor === "") return "Tria a quin contenidor va.";

  let clau = normalitza(objecte);

  // SI JA ÉS A LA BASE DE DADES, NO CAL PROPOSAR-LO
  let existent = residus.find(function (r) { return r.claus.includes(clau); });
  if (existent) {
    return "«" + objecte + "» ja és a la base de dades: va al " + nomContenidor(existent.contenidor) + ".";
  }

  // SI JA HI HA UNA PETICIÓ PENDENT, TAMPOC
  let pendent = llegeixPeticions().find(function (p) {
    return p.estat === "pendent" && normalitza(p.objecte) === clau;
  });
  if (pendent) return "Ja hi ha una petició pendent per a aquest objecte.";

  return "";
}

formulariProposta.addEventListener("submit", function (e) {
  e.preventDefault();

  let usuari = usuariActual();
  if (!usuari) {
    mostraMissatgeProposta("Cal iniciar sessió per enviar una petició.", "error");
    mostraVista();
    return;
  }

  let objecte = netejaText(document.getElementById("p-objecte").value);
  let contenidor = document.getElementById("p-contenidor").value;
  let nota = netejaText(document.getElementById("p-nota").value);
  let sinonims = document.getElementById("p-sinonims").value
    .split(";")
    .map(netejaText)
    .filter(function (s) { return s !== ""; })
    .join(";");

  let error = validaProposta(objecte, contenidor);
  if (error !== "") {
    mostraMissatgeProposta(error, "error");
    return;
  }

  let peticions = llegeixPeticions();
  peticions.push({
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    objecte: objecte,
    contenidor: contenidor,
    nota: nota,
    sinonims: sinonims,
    estat: "pendent",
    usuari: usuari.correu,
    data: Date.now()
  });

  if (!desaPeticions(peticions)) {
    mostraMissatgeProposta("No s'ha pogut desar la petició: el navegador no permet l'emmagatzematge local.", "error");
    return;
  }

  formulariProposta.reset();
  mostraMissatgeProposta("Petició enviada. Un administrador la revisarà aviat.", "ok");
  pintaPeticions();
  actualitzaInsigniaMenu();
});

// AL TORNAR A ESCRIURE, ES TREU EL MISSATGE ANTERIOR
formulariProposta.addEventListener("input", function () {
  mostraMissatgeProposta("", "");
});

formulariProposta.addEventListener("reset", function () {
  mostraMissatgeProposta("", "");
});

// MOSTRA LA PANTALLA DE PROPOSTA: L'ACCÉS (SENSE SESSIÓ) O EL FORMULARI I LES PETICIONS PRÒPIES
function pintaProposta() {
  let usuari = usuariActual();
  document.getElementById("acces-usuari").hidden = (usuari !== null);
  document.getElementById("zona-proposta").hidden = (usuari === null);

  if (usuari) {
    document.getElementById("salutacio").textContent = "Hola, " + usuari.nom;
    pintaPeticions();
  }
}

// LLISTA LES PETICIONS DE L'USUARI QUE HA INICIAT SESSIÓ (CAP USUARI VEU LES D'ALTRES)
function pintaPeticions() {
  let llista = document.getElementById("llista-peticions");
  llista.replaceChildren();

  let usuari = usuariActual();
  if (!usuari) return;

  let peticions = llegeixPeticions()
    .filter(function (p) { return p.usuari === usuari.correu; })
    .reverse();

  if (peticions.length === 0) {
    buidaMissatgeLlista(llista, "Encara no has fet cap petició.");
    return;
  }
  for (let i = 0; i < peticions.length; i++) {
    llista.appendChild(creaFilaPeticio(peticions[i], false));
  }
}


// PANTALLA 3: ADMINISTRACIÓ

// CREA LA FITXA D'UNA PETICIÓ PENDENT AMB EL SELECTOR DE CONTENIDOR I ELS BOTONS
function creaFitxaPendent(p) {
  let fitxa = document.createElement("article");
  fitxa.className = "peticio-admin";
  fitxa.dataset.id = p.id;

  let nom = document.createElement("strong");
  nom.className = "nom-peticio";
  nom.textContent = p.objecte;

  let detalls = document.createElement("p");
  detalls.className = "detall-peticio";
  let trossos = ["Proposada per " + textAutor(p) + " el " + formataData(p.data)];
  if (p.nota !== "") trossos.push("Nota: " + p.nota);
  if (p.sinonims !== "") trossos.push("Altres noms: " + p.sinonims.split(";").join(", "));
  detalls.textContent = trossos.join(" · ");

  // L'ADMINISTRADOR POT CORREGIR EL CONTENIDOR ABANS D'ACCEPTAR
  let select = document.createElement("select");
  select.setAttribute("aria-label", "Contenidor de " + p.objecte);
  for (let clau in CONTENIDORS) {
    let opcio = document.createElement("option");
    opcio.value = clau;
    opcio.textContent = CONTENIDORS[clau].icona + " " + CONTENIDORS[clau].nom;
    if (clau === p.contenidor) opcio.selected = true;
    select.appendChild(opcio);
  }

  let accepta = document.createElement("button");
  accepta.type = "button";
  accepta.className = "boto primari";
  accepta.dataset.accio = "acceptada";
  accepta.textContent = "Accepta";

  let rebutja = document.createElement("button");
  rebutja.type = "button";
  rebutja.className = "boto perill";
  rebutja.dataset.accio = "rebutjada";
  rebutja.textContent = "Rebutja";

  let controls = document.createElement("div");
  controls.className = "controls-peticio";
  controls.append(select, accepta, rebutja);

  fitxa.append(nom, detalls, controls);
  return fitxa;
}

// ACCEPTA O REBUTJA UNA PETICIÓ
function resolPeticio(id, estat, contenidor) {
  if (!esAdmin()) return;

  let peticions = llegeixPeticions();
  let p = peticions.find(function (x) { return x.id === id; });
  if (!p || p.estat !== "pendent") return;

  p.estat = estat;
  if (estat === "acceptada") p.contenidor = contenidor;
  desaPeticions(peticions);

  // SI S'ACCEPTA, LA BASE DE DADES ES TORNA A CARREGAR I L'OBJECTE JA ES POT CERCAR
  if (estat === "acceptada") carregaCSV();

  pintaAdmin();
  actualitzaInsigniaMenu();

  // I ES DESEN ELS FITXERS (SI LA CARPETA ESTÀ CONNECTADA)
  if (estat === "acceptada") desaAutomatic();
}

document.getElementById("llista-pendents").addEventListener("click", function (e) {
  let boto = e.target.closest("button[data-accio]");
  if (!boto) return;

  let fitxa = boto.closest(".peticio-admin");
  let contenidor = fitxa.querySelector("select").value;
  resolPeticio(fitxa.dataset.id, boto.dataset.accio, contenidor);
});

// MOSTRA L'ACCÉS D'ADMINISTRADOR (SENSE SESSIÓ) O EL PANELL D'ADMINISTRACIÓ
function pintaAccesAdmin() {
  let admin = esAdmin();
  document.getElementById("acces-admin").hidden = admin;
  document.getElementById("zona-admin").hidden = !admin;
  actualitzaInsigniaMenu();
  if (admin) pintaAdmin();
}

function pintaAdmin() {
  let peticions = llegeixPeticions();
  let pendents = peticions.filter(function (p) { return p.estat === "pendent"; });
  let resoltes = peticions.filter(function (p) { return p.estat !== "pendent"; }).reverse();
  let acceptades = peticions.filter(function (p) { return p.estat === "acceptada"; }).length;

  document.getElementById("resum-admin").textContent =
    "La base de dades té " + residus.length + " objectes (" + acceptades +
    " afegits per peticions). Peticions pendents: " + pendents.length + ".";

  let zonaPendents = document.getElementById("llista-pendents");
  zonaPendents.replaceChildren();
  if (pendents.length === 0) {
    let buit = document.createElement("p");
    buit.className = "llista-buida";
    buit.textContent = "No hi ha cap petició pendent.";
    zonaPendents.appendChild(buit);
  }
  for (let i = 0; i < pendents.length; i++) {
    zonaPendents.appendChild(creaFitxaPendent(pendents[i]));
  }

  pintaEstatFitxers();

  let historial = document.getElementById("llista-historial");
  historial.replaceChildren();
  if (resoltes.length === 0) buidaMissatgeLlista(historial, "Encara no s'ha resolt cap petició.");
  for (let i = 0; i < resoltes.length; i++) {
    historial.appendChild(creaFilaPeticio(resoltes[i], true));
  }
}


// DESCÀRREGA DELS FITXERS ACTUALITZATS (residus.csv I dades.js)

function descarrega(nomFitxer, text, tipus) {
  let blob = new Blob([text], { type: tipus });
  let url = URL.createObjectURL(blob);
  let enllac = document.createElement("a");
  enllac.href = url;
  enllac.download = nomFitxer;
  document.body.appendChild(enllac);
  enllac.click();
  enllac.remove();
  URL.revokeObjectURL(url);
}

// EL CSV VA DINS D'UNA PLANTILLA DE TEXT (`...`) DE dades.js: ES PROTEGEIXEN \, ` I ${
function escapaPlantilla(text) {
  return text.replace(/\\/g, "\\\\").replace(/`/g, "\\`").replace(/\$\{/g, "\\${");
}

function desescapaPlantilla(text) {
  return text.replace(/\\(\\|`|\$\{)/g, "$1");
}

// CONTINGUT DE dades.js AMB EL CSV ACTUALITZAT (PER A LA DESCÀRREGA MANUAL)
function textDadesJS() {
  return "// DADES INTEGRADES A LA WEB: CÒPIA DEL CONTINGUT DE residus.csv\n" +
         "// SI ES MODIFICA residus.csv, CAL ACTUALITZAR TAMBÉ AQUEST TEXT.\n" +
         "const DADES_CSV = `" + escapaPlantilla(csvActual()) + "`;\n";
}

document.getElementById("baixa-csv").addEventListener("click", function () {
  // EL "\uFEFF" FA QUE EXCEL ENTENGUI ELS ACCENTS
  descarrega("residus.csv", "\uFEFF" + csvActual(), "text/csv;charset=utf-8");
});

document.getElementById("baixa-js").addEventListener("click", function () {
  descarrega("dades.js", textDadesJS(), "text/javascript;charset=utf-8");
});


// DESAT AUTOMÀTIC ALS FITXERS DE LA WEB
// ES FA SERVIR L'API D'ACCÉS A FITXERS DEL NAVEGADOR (NOMÉS CHROME I EDGE).
// L'USUARI TRIA UNA VEGADA LA CARPETA DE LA WEB I EL NAVEGADOR EN RECORDA L'ACCÉS.

const SUPORT_CARPETA = ("showDirectoryPicker" in window);
const estatFitxers = document.getElementById("estat-fitxers");
const botoConnecta = document.getElementById("connecta-carpeta");

function mostraEstatFitxers(text, tipus) {
  estatFitxers.textContent = text;
  estatFitxers.className = "missatge " + tipus;
}

// LA CARPETA TRIADA ES GUARDA A IndexedDB PERQUÈ ES PUGUI RECORDAR AL TORNAR A OBRIR LA WEB
function obreBaseHandles() {
  return new Promise(function (resolve, reject) {
    let peticio = indexedDB.open("residusWeb", 1);
    peticio.onupgradeneeded = function () { peticio.result.createObjectStore("handles"); };
    peticio.onsuccess = function () { resolve(peticio.result); };
    peticio.onerror = function () { reject(peticio.error); };
  });
}

async function desaCarpeta(carpeta) {
  let db = await obreBaseHandles();
  return new Promise(function (resolve, reject) {
    let t = db.transaction("handles", "readwrite");
    t.objectStore("handles").put(carpeta, "carpeta");
    t.oncomplete = resolve;
    t.onerror = function () { reject(t.error); };
  });
}

async function llegeixCarpeta() {
  try {
    let db = await obreBaseHandles();
    return await new Promise(function (resolve, reject) {
      let peticio = db.transaction("handles").objectStore("handles").get("carpeta");
      peticio.onsuccess = function () { resolve(peticio.result || null); };
      peticio.onerror = function () { reject(peticio.error); };
    });
  } catch (error) {
    return null;
  }
}

// RETORNA LES PETICIONS ACCEPTADES QUE ENCARA NO SÓN AL TEXT CSV INDICAT
function peticionsFaltants(csv) {
  let noms = new Set();
  let files = llegeixCSV(csv);
  for (let i = 1; i < files.length; i++) {
    noms.add(normalitza(files[i][0] || ""));
  }

  let faltants = [];
  let peticions = llegeixPeticions();
  for (let i = 0; i < peticions.length; i++) {
    if (peticions[i].estat !== "acceptada") continue;
    let clau = normalitza(peticions[i].objecte);
    if (noms.has(clau)) continue;
    noms.add(clau);
    faltants.push(peticions[i]);
  }
  return faltants;
}

// AFEGEIX AL FINAL D'UN CSV NOMÉS LES FILES QUE FALTEN (EL QUE JA HI HAVIA NO ES TOCA)
function afegeixAlCSV(csv) {
  let faltants = peticionsFaltants(csv);
  if (faltants.length === 0) return { text: csv, afegits: 0 };

  let text = (csv === "" || csv.endsWith("\n")) ? csv : csv + "\n";
  for (let i = 0; i < faltants.length; i++) {
    text += filaCSV(faltants[i]) + "\n";
  }
  return { text: text, afegits: faltants.length };
}

// IGUAL QUE L'ANTERIOR PERÒ PER AL FITXER dades.js: ES CONSERVA TOT EL QUE HI HAGI FORA DE LA PLANTILLA
// (COMENTARIS, ETC.). RETORNA null SI EL FITXER NO TÉ EL FORMAT ESPERAT.
function afegeixADadesJS(textJS) {
  let inici = textJS.indexOf("`");
  let fi = textJS.lastIndexOf("`");
  if (!textJS.includes("DADES_CSV") || inici === -1 || fi <= inici) return null;

  let resultat = afegeixAlCSV(desescapaPlantilla(textJS.slice(inici + 1, fi)));
  return {
    text: textJS.slice(0, inici + 1) + escapaPlantilla(resultat.text) + textJS.slice(fi),
    afegits: resultat.afegits
  };
}

async function escriuFitxer(fitxer, text) {
  let escriptor = await fitxer.createWritable();
  await escriptor.write(text);
  await escriptor.close();
}

// ACTUALITZA dades.js I residus.csv DE LA CARPETA CONNECTADA AMB LES PETICIONS ACCEPTADES
async function desaAutomatic() {
  let carpeta = await llegeixCarpeta();
  if (!carpeta) {
    mostraEstatFitxers("Petició acceptada, però no es desa als fitxers: connecta la carpeta o descarrega'ls.", "error");
    return false;
  }

  try {
    if (carpeta.requestPermission) {
      let permis = await carpeta.requestPermission({ mode: "readwrite" });
      if (permis !== "granted") throw new Error("No s'ha donat permís per escriure a la carpeta.");
    }

    // dades.js HA D'EXISTIR: AIXÍ ES COMPROVA QUE ÉS LA CARPETA CORRECTA
    let fitxerJS = await carpeta.getFileHandle("dades.js");
    let resultatJS = afegeixADadesJS(await (await fitxerJS.getFile()).text());
    if (resultatJS === null) throw new Error("dades.js no té el format esperat.");

    let fitxerCSV = await carpeta.getFileHandle("residus.csv", { create: true });
    let textCSV = await (await fitxerCSV.getFile()).text();
    if (textCSV.charCodeAt(0) === 0xFEFF) textCSV = textCSV.slice(1);
    let resultatCSV = (textCSV.trim() === "") ? { text: csvActual(), afegits: 1 } : afegeixAlCSV(textCSV);

    if (resultatJS.afegits > 0) await escriuFitxer(fitxerJS, resultatJS.text);
    if (resultatCSV.afegits > 0) await escriuFitxer(fitxerCSV, "\uFEFF" + resultatCSV.text);

    if (resultatJS.afegits === 0 && resultatCSV.afegits === 0) {
      mostraEstatFitxers("Els fitxers ja estan al dia.", "ok");
    } else {
      mostraEstatFitxers("Fitxers actualitzats: " + resultatJS.afegits + " objecte(s) nou(s) a dades.js i residus.csv.", "ok");
    }
    return true;
  } catch (error) {
    let missatge = (error.name === "NotFoundError")
      ? "La carpeta connectada no conté dades.js. Torna a connectar la carpeta de la web."
      : error.message;
    mostraEstatFitxers("No s'han pogut desar els fitxers (" + missatge + "). Fes servir els botons de descàrrega.", "error");
    return false;
  }
}

// MOSTRA SI LA CARPETA ESTÀ CONNECTADA (ES CRIDA AL OBRIR L'ADMINISTRACIÓ)
async function pintaEstatFitxers() {
  if (!SUPORT_CARPETA) {
    botoConnecta.hidden = true;
    mostraEstatFitxers("Aquest navegador no permet desar automàticament. Fes servir Chrome o Edge o descarrega els fitxers.", "error");
    return;
  }
  let carpeta = await llegeixCarpeta();
  if (carpeta) {
    botoConnecta.textContent = "Canvia la carpeta";
    mostraEstatFitxers("Desat automàtic activat: carpeta «" + carpeta.name + "».", "ok");
  } else {
    botoConnecta.textContent = "Connecta la carpeta de la web";
    mostraEstatFitxers("Desat automàtic desactivat: cal connectar la carpeta.", "");
  }
}

botoConnecta.addEventListener("click", async function () {
  try {
    let carpeta = await window.showDirectoryPicker({ mode: "readwrite" });
    await carpeta.getFileHandle("dades.js");
    await desaCarpeta(carpeta);
    await pintaEstatFitxers();
    await desaAutomatic();
  } catch (error) {
    if (error.name === "AbortError") return;
    let missatge = (error.name === "NotFoundError")
      ? "Aquesta carpeta no conté dades.js. Tria la carpeta de la web (la que té index.html)."
      : error.message;
    mostraEstatFitxers("No s'ha pogut connectar la carpeta: " + missatge, "error");
  }
});


// INICI
ompleContenidorsProposta();
actualitzaInsigniaMenu();
mostraVista();
