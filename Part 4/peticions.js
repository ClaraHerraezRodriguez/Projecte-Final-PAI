// PANTALLES DE LA WEB: CERCA, PROPOSTA D'OBJECTES I ADMINISTRACIÓ
// ES FAN SERVIR LES FUNCIONS I LES DADES DE script.js (residus, CONTENIDORS, carregaCSV...)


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

  if (nom === "proposta") pintaPeticions();
  if (nom === "admin") pintaAdmin();
  window.scrollTo(0, 0);
}

// S'OBRE LA PANTALLA DE PROPOSTA AMB EL NOM JA ESCRIT (S'US DES DE LA CERCA)
function obreProposta(nom) {
  document.getElementById("p-objecte").value = nom;
  location.hash = "#proposta";
  mostraVista();
  document.getElementById("p-contenidor").focus();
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
  insignia.hidden = (pendents === 0);
}

// CREA UN ELEMENT DE LLISTA AMB EL NOM, EL CONTENIDOR I L'ESTAT D'UNA PETICIÓ
function creaFilaPeticio(p) {
  let li = document.createElement("li");

  let text = document.createElement("span");
  let nom = document.createElement("strong");
  nom.textContent = p.objecte;
  let detall = document.createElement("span");
  detall.className = "detall-peticio";
  detall.textContent = " → " + nomContenidor(p.contenidor) + " · " + formataData(p.data);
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

// LLISTA LES ÚLTIMES PETICIONS AMB EL SEU ESTAT
function pintaPeticions() {
  let llista = document.getElementById("llista-peticions");
  llista.replaceChildren();

  let peticions = llegeixPeticions().slice().reverse().slice(0, 8);
  if (peticions.length === 0) {
    buidaMissatgeLlista(llista, "Encara no hi ha cap petició.");
    return;
  }
  for (let i = 0; i < peticions.length; i++) {
    llista.appendChild(creaFilaPeticio(peticions[i]));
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
  let trossos = ["Proposada el " + formataData(p.data)];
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
}

document.getElementById("llista-pendents").addEventListener("click", function (e) {
  let boto = e.target.closest("button[data-accio]");
  if (!boto) return;

  let fitxa = boto.closest(".peticio-admin");
  let contenidor = fitxa.querySelector("select").value;
  resolPeticio(fitxa.dataset.id, boto.dataset.accio, contenidor);
});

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

  let historial = document.getElementById("llista-historial");
  historial.replaceChildren();
  if (resoltes.length === 0) buidaMissatgeLlista(historial, "Encara no s'ha resolt cap petició.");
  for (let i = 0; i < resoltes.length; i++) {
    historial.appendChild(creaFilaPeticio(resoltes[i]));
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

// CONTINGUT DE dades.js AMB EL CSV ACTUALITZAT (ES PROTEGEIXEN \, ` I ${ PERQUÈ VAN DINS D'UNA PLANTILLA DE TEXT)
function textDadesJS() {
  let csv = csvActual()
    .replace(/\\/g, "\\\\")
    .replace(/`/g, "\\`")
    .replace(/\$\{/g, "\\${");

  return "// DADES INTEGRADES A LA WEB: CÒPIA DEL CONTINGUT DE residus.csv\n" +
         "// SI ES MODIFICA residus.csv, CAL ACTUALITZAR TAMBÉ AQUEST TEXT.\n" +
         "const DADES_CSV = `" + csv + "`;\n";
}

document.getElementById("baixa-csv").addEventListener("click", function () {
  // EL "\uFEFF" FA QUE EXCEL ENTENGUI ELS ACCENTS
  descarrega("residus.csv", "\uFEFF" + csvActual(), "text/csv;charset=utf-8");
});

document.getElementById("baixa-js").addEventListener("click", function () {
  descarrega("dades.js", textDadesJS(), "text/javascript;charset=utf-8");
});


// INICI
ompleContenidorsProposta();
actualitzaInsigniaMenu();
mostraVista();
