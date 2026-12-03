

// INFORMACIÓ DE CADA CONTENIDOR QUE APAREIX A LA COLUMNA "CONTENIDOR" DEL CSV
const CONTENIDORS = {
  gris:        { nom: "Contenidor gris" },
  groc:        { nom: "Contenidor groc" },
  blau:        { nom: "Contenidor blau" },
  verd:        { nom: "Contenidor verd" },
  marro:       { nom: "Contenidor marró" },
  deixalleria: { nom: "Deixalleria" },
  roba:        { nom: "Contenidor de roba" },
  farmacia:    { nom: "Farmàcia" }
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
  targeta.className = "targeta";

  let nom = document.createElement("p");
  nom.className = "nom-objecte";
  nom.textContent = residu.objecte;

  let info = CONTENIDORS[residu.contenidor];
  let insignia = document.createElement("span");
  insignia.className = "insignia " + residu.contenidor;
  insignia.textContent = info ? info.nom : residu.contenidor;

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
  }
}


function ompleSuggeriments() {
  let datalist = document.getElementById("suggeriments");
  for (let i = 0; i < residus.length; i++) {
    let opcio = document.createElement("option");
    opcio.value = residus[i].objecte;
    datalist.appendChild(opcio);
  }
}


function dadesCarregades(text) {
  residus = creaLlistaResidus(llegeixCSV(text));
  ompleSuggeriments();
  missatgeEstat.textContent = "Dades carregades: " + residus.length + " objectes.";
  document.getElementById("carrega-manual").hidden = true;
}


function carregaCSV() {
  fetch("residus.csv")
    .then(function (resposta) {
      if (!resposta.ok) throw new Error("No s'ha trobat residus.csv");
      return resposta.text();
    })
    .then(dadesCarregades)
    .catch(function () {
      missatgeEstat.textContent = "No s'ha pogut llegir residus.csv automàticament. Selecciona'l a mà.";
      document.getElementById("carrega-manual").hidden = false;
    });
}


document.getElementById("fitxer-csv").addEventListener("change", function (e) {
  let fitxer = e.target.files[0];
  if (!fitxer) return;
  let lector = new FileReader();
  lector.onload = function () { dadesCarregades(lector.result); };
  lector.readAsText(fitxer, "UTF-8");
});


document.getElementById("formulari-cerca").addEventListener("submit", function (e) {
  e.preventDefault();
  mostraResultats();
});

carregaCSV();
