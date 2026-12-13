/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.
*/

function exercici01() {
  // TODO: Calcula quants registres hi ha a obj i mostra el nombre total a #resultats.
  
  let resultats = document.getElementById("resultats");

    if (!resultats) {
      return;
    }

    resultats.replaceChildren();

    if (!Array.isArray(obj) || obj.length === 0) {
      let avis = document.createElement("p");
      avis.className = "estat-buit";
      avis.textContent = "Carrega primer un fitxer CSV per veure el total d'accidents.";
      resultats.appendChild(avis);
      return;
    }

    let titol = document.createElement("h3");
    titol.textContent = "Exercici 01 — Total d'accidents";

    let paragraf = document.createElement("p");
    paragraf.textContent = "Nombre total de registres d'accident carregats:";

    let xifra = document.createElement("span");
    xifra.className = "xifra-enquadrada";
    xifra.textContent = obj.length;
    
    paragraf.appendChild(xifra);
    resultats.append(titol, paragraf);

    
}

let enllacExer01 = document.getElementById("exer01");
      if (enllacExer01) {
        enllacExer01.addEventListener("click", (event) => {
        event.preventDefault();
        exercici01();
      });
      }



function exercici02() {
  // TODO: Determina el dia de la setmana amb més accidents i mostra'n el resultat.
  let resultats = document.getElementById("resultats");
  if (!resultats) {
    return;
  }

  resultats.replaceChildren();

  if (!Array.isArray(obj) || obj.length === 0) {
    const avis = document.createElement("p");
    avis.className = "estat-buit";
    avis.textContent = "Carrega primer un fitxer CSV per veure el dia amb més accidents.";
    resultats.appendChild(avis);
    return;
  }

  let recompteDies = {};
  obj.forEach(function (accident) {
    let dia = accident.diaSet || "Sense dia";
    recompteDies[dia] = (recompteDies[dia] || 0) + 1;
  });

 
  let diaMax = "";
  let maxAccidents = 0;

  Object.entries(recompteDies).forEach(function (entrada) {
    let dia = entrada[0];
    let total = entrada[1];
    if (total > maxAccidents) {
      maxAccidents = total;
      diaMax = dia;
    }
  });

  
  let titol = document.createElement("h3");
  titol.textContent = "Exercici 02 — Dia de la setmana amb més accidents";

  const paragraf = document.createElement("p");
  paragraf.className = "linia-resultat";
  paragraf.textContent = `Dia amb més accidents (${diaMax}):`;

  const xifra = document.createElement("span");
  xifra.className = "xifra-enquadrada";
  xifra.textContent = maxAccidents;

  paragraf.appendChild(xifra);
  resultats.append(titol, paragraf);
}

let enllacExer02 = document.getElementById("exer02");
      if (enllacExer02) {
        enllacExer02.addEventListener("click", (event) => {
        event.preventDefault();
        exercici02();
      });
      }



function exercici03() {
  // TODO: Calcula els accidents de cada districte i genera'n una llista HTML.
  let resultats = document.getElementById("resultats");
  if (!resultats) {
    return;
  }

  resultats.replaceChildren();

  if (!Array.isArray(obj) || obj.length === 0) {
    const avis = document.createElement("p");
    avis.className = "estat-buit";
    avis.textContent = "Carrega primer un fitxer CSV per veure els accidents per districte.";
    resultats.appendChild(avis);
    return;
  }

  // RECOMPTE PER CODI DE DISTRICTE (EL -1 SÓN ELS REGISTRES SENSE DISTRICTE IDENTIFICAT)
  let recompteDistrictes = {};
  obj.forEach(function (accident) {
    let codi = accident.nDist;
    if (!recompteDistrictes[codi]) {
      recompteDistrictes[codi] = { nom: accident.districte, total: 0 };
    }
    recompteDistrictes[codi].total++;
  });

  // ORDENEM PEL CODI DEL DISTRICTE, DEIXANT EL -1 (DESCONEGUT) AL FINAL
  let codis = Object.keys(recompteDistrictes).map(Number).sort(function (a, b) {
    if (a === -1) return 1;
    if (b === -1) return -1;
    return a - b;
  });

  let titol = document.createElement("h3");
  titol.textContent = "Exercici 03 — Accidents per districte";

  let llista = document.createElement("ul");
  llista.className = "llista-districtes";

  codis.forEach(function (codi) {
    let districte = recompteDistrictes[codi];
    let item = document.createElement("li");

    let nom = document.createElement("span");
    nom.className = "nom-districte";
    if (codi === -1) {
      item.classList.add("districte-desconegut");
      nom.textContent = "Districte desconegut";
    } else {
      nom.textContent = districte.nom || "Districte " + codi;
    }

    let total = document.createElement("strong");
    total.className = "total-districte";
    total.textContent = districte.total;

    item.append(nom, total);
    llista.appendChild(item);
  });

  resultats.append(titol, llista);
}

let enllacExer03 = document.getElementById("exer03");
      if (enllacExer03) {
        enllacExer03.addEventListener("click", (event) => {
        event.preventDefault();
        exercici03();
      });
      }

function exercici04() {
  creaFormulari();
  // TODO: Afegeix un eventListener al selector creat per mostrar els accidents del districte triat.
  let selector = document.getElementById("districtes");

  // SI NO HI HA DADES, CREAFORMULARI() JA HA MOSTRAT L'AVÍS I NO HI HA SELECTOR
  if (!selector) {
    return;
  }

  let resultats = document.getElementById("resultats");

  let titol = document.createElement("h3");
  titol.textContent = "Exercici 04 — Accidents d'un districte";

  let sortida = document.createElement("p");
  sortida.className = "linia-resultat";
  sortida.setAttribute("aria-live", "polite");

  resultats.prepend(titol);
  resultats.appendChild(sortida);

  // MOSTRA EL TOTAL D'ACCIDENTS DEL DISTRICTE SELECCIONAT
  function mostraTotalDistricte() {
    let nomDistricte = selector.value;
    let nomMostrat = selector.options[selector.selectedIndex].textContent;
    let total = 0;

    obj.forEach(function (accident) {
      if (accident.districte === nomDistricte) {
        total++;
      }
    });

    sortida.textContent = "Accidents a " + nomMostrat + ":";
    let xifra = document.createElement("span");
    xifra.className = "xifra-enquadrada";
    xifra.textContent = total;
    sortida.appendChild(xifra);
  }

  selector.addEventListener("change", mostraTotalDistricte);

  // EL PRIMER DISTRICTE JA VE SELECCIONAT: MOSTREM EL SEU TOTAL DES DEL PRINCIPI
  mostraTotalDistricte();
}

let enllacExer04 = document.getElementById("exer04");
      if (enllacExer04) {
        enllacExer04.addEventListener("click", (event) => {
        event.preventDefault();
        exercici04();
      });
      }

