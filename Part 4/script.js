

// INFORMACIÓ DE CADA CONTENIDOR QUE APAREIX A LA COLUMNA "CONTENIDOR" DEL CSV
const CONTENIDORS = {
  gris:        { nom: "Contenidor gris",    icona: "🗑️", descripcio: "Rebuig" },
  groc:        { nom: "Contenidor groc",    icona: "🧴", descripcio: "Envasos de plàstic i metall" },
  blau:        { nom: "Contenidor blau",    icona: "📰", descripcio: "Paper i cartró" },
  verd:        { nom: "Contenidor verd",    icona: "🍾", descripcio: "Envasos de vidre" },
  marro:       { nom: "Contenidor marró",   icona: "🍂", descripcio: "Matèria orgànica" },
  deixalleria: { nom: "Deixalleria",        icona: "♻️", descripcio: "Residus especials i voluminosos" },
  roba:        { nom: "Contenidor de roba", icona: "👕", descripcio: "Roba i tèxtil" },
  farmacia:    { nom: "Farmàcia",           icona: "💊", descripcio: "Medicaments" }
};

let residus = [];   // AQUÍ ES GUARDEN ELS OBJECTES LLEGITS DEL CSV


// LECTURA DEL CSV


// Converteix el text d'un CSV en un array de files (cada fila és un array de camps).
// Respecta els camps entre cometes, que poden contenir comes ("desodorant, escuma").

function llegeixCSV(text) {
  if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);  

  let files = [];
  let fila = [];
  let camp = "";
  let entreComes = false;

  for (let i = 0; i < text.length; i++) {
    let c = text[i];

    if (entreComes) {
      if (c === '"') {
        if (text[i + 1] === '"') { camp += '"'; i++; } 
        else entreComes = false;
      } else {
        camp += c;
      }
    } else if (c === '"') {
      entreComes = true;
    } else if (c === ",") {
      fila.push(camp);
      camp = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      fila.push(camp);
      files.push(fila);
      fila = [];
      camp = "";
    } else {
      camp += c;
    }
  }
  if (camp !== "" || fila.length > 0) {
    fila.push(camp);
    files.push(fila);
  }
  return files;
}


function normalitza(text) {
  return text
    .toLowerCase()
    .replace(/’/g, "'")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}


function creaLlistaResidus(files) {
  let llista = [];

  for (let i = 1; i < files.length; i++) {
    let fila = files[i];
    let objecte = (fila[0] || "").trim();
    if (objecte === "") continue;

    let sinonims = (fila[3] || "").split(";");
    let claus = [normalitza(objecte)];
    for (let j = 0; j < sinonims.length; j++) {
      if (sinonims[j].trim() !== "") claus.push(normalitza(sinonims[j]));
    }

    llista.push({
      objecte: objecte,
      contenidor: (fila[1] || "").trim(),
      nota: (fila[2] || "").trim(),
      claus: claus   
    });
  }
  return llista;
}


//COMPARACIÓ


// Compara el que ha escrit l'usuari amb els objectes del CSV.
// Retorna { exactes: [...], semblants: [...] }
// exactes: coincideix amb el nom o amb un sinònim
// semblants: el text és dins del nom (o al revés)

function cercaObjecte(consulta) {
  let q = normalitza(consulta);
  let exactes = [];
  let semblants = [];
  if (q === "") return { exactes, semblants };

  for (let i = 0; i < residus.length; i++) {
    let claus = residus[i].claus;
    let esExacte = false;
    let esSemblant = false;

    for (let j = 0; j < claus.length; j++) {
      if (claus[j] === q) esExacte = true;
      else if (claus[j].includes(q)) esSemblant = true;
      // Només amb el nom principal (j === 0): si escriu "diari vell" i hi ha "diari"
      else if (j === 0 && claus[j].length >= 4 && q.includes(claus[j])) esSemblant = true;
    }

    if (esExacte) exactes.push(residus[i]);
    else if (esSemblant) semblants.push(residus[i]);
  }
  return { exactes, semblants };
}


const zonaResultats = document.getElementById("resultats");
const missatgeEstat = document.getElementById("estat");
const campObjecte = document.getElementById("objecte");


function creaTargeta(residu) {
  let targeta = document.createElement("article");
  targeta.className = "targeta " + residu.contenidor;

  let nom = document.createElement("p");
  nom.className = "nom-objecte";
  nom.textContent = residu.objecte;

  let info = CONTENIDORS[residu.contenidor];
  let insignia = document.createElement("span");
  insignia.className = "insignia " + residu.contenidor;
  insignia.textContent = info ? info.icona + " " + info.nom : residu.contenidor;

  targeta.append(nom, insignia);

  if (residu.nota !== "") {
    let nota = document.createElement("p");
    nota.className = "nota";
    nota.textContent = "Nota: " + residu.nota;
    targeta.appendChild(nota);
  }
  return targeta;
}

function mostraGrup(titol, llista, maxim) {
  let h2 = document.createElement("h2");
  h2.textContent = titol;
  zonaResultats.appendChild(h2);

  for (let i = 0; i < llista.length && i < maxim; i++) {
    zonaResultats.appendChild(creaTargeta(llista[i]));
  }
}


function mostraResultats() {
  zonaResultats.replaceChildren();

  let consulta = campObjecte.value;
  if (consulta.trim() === "") {
    missatgeEstat.textContent = "Escriu el nom d'un objecte per cercar-lo.";
    return;
  }
  if (residus.length === 0) {
    missatgeEstat.textContent = "Encara no s'han carregat les dades.";
    return;
  }

  let resultat = cercaObjecte(consulta);
  missatgeEstat.textContent = "";

  if (resultat.exactes.length > 0) {
    mostraGrup("Això és el que hem trobat:", resultat.exactes, 10);
  }
  if (resultat.semblants.length > 0) {
    let titol = resultat.exactes.length > 0 ? "També et pot interessar:" : "No hi ha coincidència exacta. Potser et refereixes a:";
    mostraGrup(titol, resultat.semblants, 8);
  }
  if (resultat.exactes.length === 0 && resultat.semblants.length === 0) {
    let avis = document.createElement("p");
    avis.className = "no-trobat";
    avis.textContent = "No hem trobat «" + consulta.trim() + "». Prova amb un altre nom o consulta la deixalleria.";
    zonaResultats.appendChild(avis);

    // L'USUARI POT PROPOSAR L'OBJECTE PERQUÈ UN ADMINISTRADOR L'AFEGEIXI (VEGEU peticions-i-sessio.js)
    let boto = document.createElement("button");
    boto.type = "button";
    boto.className = "boto-enllac";
    boto.textContent = "➕ Proposa afegir «" + consulta.trim() + "» a la base de dades";
    boto.addEventListener("click", function () {
      obreProposta(consulta.trim());
    });
    zonaResultats.appendChild(boto);
  }
}


function ompleSuggeriments() {
  let datalist = document.getElementById("suggeriments");
  datalist.replaceChildren();
  for (let i = 0; i < residus.length; i++) {
    let opcio = document.createElement("option");
    opcio.value = residus[i].objecte;
    datalist.appendChild(opcio);
  }
}


function dadesCarregades(text) {
  residus = creaLlistaResidus(llegeixCSV(text));
  ompleSuggeriments();
  creaContenidors();
  document.getElementById("comptador").textContent = residus.length + " objectes · " + Object.keys(CONTENIDORS).length + " contenidors";
  missatgeEstat.textContent = "";
}


// PETICIONS D'OBJECTES NOUS
// ES GUARDEN AL NAVEGADOR (localStorage). CADA PETICIÓ: { id, objecte, contenidor, nota, sinonims, estat, data }
// ESTAT: "pendent", "acceptada" O "rebutjada"
const CLAU_PETICIONS = "peticionsResidus";

function llegeixPeticions() {
  try {
    let dades = JSON.parse(localStorage.getItem(CLAU_PETICIONS) || "[]");
    return Array.isArray(dades) ? dades : [];
  } catch (error) {
    return [];
  }
}

// RETORNA false SI EL NAVEGADOR NO PERMET DESAR
function desaPeticions(llista) {
  try {
    localStorage.setItem(CLAU_PETICIONS, JSON.stringify(llista));
    return true;
  } catch (error) {
    return false;
  }
}

// PREPARA UN CAMP PER A UNA FILA DE CSV: SI TÉ COMES, COMETES O SALTS DE LÍNIA, ES POSA ENTRE COMETES
function campCSV(text) {
  text = String(text || "");
  if (text.includes(",") || text.includes('"') || text.includes("\n")) {
    return '"' + text.replace(/"/g, '""') + '"';
  }
  return text;
}

function filaCSV(peticio) {
  return [peticio.objecte, peticio.contenidor, peticio.nota, peticio.sinonims].map(campCSV).join(",");
}

// FILES CSV DE LES PETICIONS ACCEPTADES QUE ENCARA NO SÓN A dades.js
// (SI dades.js JA S'HA ACTUALITZAT, L'OBJECTE JA HI ÉS I ES SALTA PER NO DUPLICAR-LO)
function textAprovades() {
  let noms = new Set();
  let files = llegeixCSV(DADES_CSV);
  for (let i = 1; i < files.length; i++) {
    noms.add(normalitza(files[i][0] || ""));
  }

  let text = "";
  let peticions = llegeixPeticions();
  for (let i = 0; i < peticions.length; i++) {
    let p = peticions[i];
    if (p.estat !== "acceptada") continue;

    let clau = normalitza(p.objecte);
    if (noms.has(clau)) continue;
    noms.add(clau);
    text += filaCSV(p) + "\n";
  }
  return text;
}

// TEXT COMPLET DEL CSV: LES DADES DE dades.js MÉS LES PETICIONS ACCEPTADES
function csvActual() {
  let base = DADES_CSV.endsWith("\n") ? DADES_CSV : DADES_CSV + "\n";
  return base + textAprovades();
}


// LES DADES ESTAN INTEGRADES A dades.js, PER AIXÒ NO CAL ADJUNTAR CAP FITXER
// S'HI AFEGEIXEN LES PETICIONS ACCEPTADES PER L'ADMINISTRADOR
function carregaCSV() {
  dadesCarregades(csvActual());
}


// QUADRÍCULA DE CONTENIDORS: CADA UN ÉS UN BOTÓ QUE MOSTRA TOT EL QUE HI VA
function creaContenidors() {
  let graella = document.getElementById("llista-contenidors");
  graella.replaceChildren();

  for (let clau in CONTENIDORS) {
    let info = CONTENIDORS[clau];
    let total = residus.filter(function (r) { return r.contenidor === clau; }).length;

    let boto = document.createElement("button");
    boto.type = "button";
    boto.className = "contenidor " + clau;
    boto.dataset.contenidor = clau;

    let icona = document.createElement("span");
    icona.className = "icona";
    icona.textContent = info.icona;

    let nom = document.createElement("strong");
    nom.textContent = info.nom;

    let descripcio = document.createElement("span");
    descripcio.className = "descripcio";
    descripcio.textContent = info.descripcio + " · " + total;

    boto.append(icona, nom, descripcio);
    graella.appendChild(boto);
  }
}


// MOSTRA TOTS ELS OBJECTES D'UN CONTENIDOR
function mostraPerContenidor(clau) {
  let llista = residus.filter(function (r) { return r.contenidor === clau; });
  campObjecte.value = "";
  zonaResultats.replaceChildren();
  missatgeEstat.textContent = "";

  let titol = document.createElement("h2");
  titol.textContent = CONTENIDORS[clau].nom + ": " + llista.length + " objectes";

  // LES TARGETES ES MOSTREN EN COLUMNES PERQUÈ LA LLISTA NO SIGUI TAN LLARGA
  let columnes = document.createElement("div");
  columnes.className = "columnes";
  for (let i = 0; i < llista.length; i++) {
    columnes.appendChild(creaTargeta(llista[i]));
  }

  zonaResultats.append(titol, columnes);
  zonaResultats.scrollIntoView({ behavior: "smooth", block: "start" });
}


document.getElementById("llista-contenidors").addEventListener("click", function (e) {
  let boto = e.target.closest(".contenidor");
  if (boto) mostraPerContenidor(boto.dataset.contenidor);
});


// EXEMPLES RÀPIDS: OMPLEN EL CAMP I FAN LA CERCA
document.getElementById("exemples").addEventListener("click", function (e) {
  let xip = e.target.closest(".xip");
  if (!xip) return;
  campObjecte.value = xip.textContent;
  mostraResultats();
  zonaResultats.scrollIntoView({ behavior: "smooth", block: "nearest" });
});


document.getElementById("formulari-cerca").addEventListener("submit", function (e) {
  e.preventDefault();
  mostraResultats();
});

carregaCSV();
