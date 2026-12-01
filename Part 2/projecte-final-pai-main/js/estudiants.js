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
    paragraf.innerHTML = `Nombre total de registres d'accident carregats:`;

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
    avis.textContent = "Carrega primer un fitxer CSV per veure el dia amb més accidents.";
    resultats.appendChild(avis);
    return;
  }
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
}

let enllacExer04 = document.getElementById("exer04");
      if (enllacExer04) {
        enllacExer04.addEventListener("click", (event) => {
        event.preventDefault();
        exercici04();
      });
      }

