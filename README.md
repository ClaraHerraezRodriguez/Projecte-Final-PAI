# Projecte final PAI 2026–2027
 
Programació d'Aplicacions a Internet (Grau de Gestió de Ciutats Intel·ligents i Sostenibles, UAB)
 
**Lliurament final - 18 de desembre de 2026**
 
## Equip
 
| Nom i cognoms | NIU |
|---|---|
| *Clara Herraez Rodríguez* | *1790123* |
| *Míriam Gómez Casado* | *1797987* |
 
## Estat general del projecte
 
| Part | Contingut | Estat |
|---|---|---|
| 1 | Formulari i validacions amb JavaScript | Acabada |
| 2 | Anàlisi de dades obertes d'accidents de Barcelona | Acabada |
| 3 | Web amb WordPress.com | En procés |
| 4 | Web amb HTML, CSS i JavaScript | En procés |
 
## Enllaços
 
- Web WordPress.com (Part 3): <https://onhohedellencar.wordpress.com/>
 
## Com executar la pràctica i on és cada part
 
No cal servidor, base de dades ni instal·lar res: n'hi ha prou amb descarregar el repositori i obrir al navegador el fitxer HTML de cada part.
 
| Part | Carpeta | Fitxers | Com executar-la |
|---|---|---|---|
| 1 | `Part 1/` | `Part1.html`, `Part1.css`, `Part1.js` | Obrir `Part1.html`. |
| 2 | `Part 2/projecte-final-pai-main/` | `index.html`, `js/estudiants.js`, `css/estudiants.css` | Obrir `index.html`, carregar el CSV de 2025 i prémer cada exercici del menú. |
| 3 | WordPress.com | <https://onhohedellencar.wordpress.com/> | Consultar l'enllaç de la web. |
| 4 | `Part 4/` | `index.html`, `style.css`, `script.js`, `dades.js`, `residus.csv` | Obrir `index.html`. |
 
- **Part 2:** cal descarregar el CSV de 2025 d'Open Data BCN (*Accidents segons causa conductor*) i seleccionar-lo a la pàgina. El fitxer no s'inclou al repositori.
- **Part 4:** les dades estan integrades a `dades.js`, de manera que no cal carregar cap fitxer.
 
---
 
## Part 1  Formulari i validacions
 
**Estat: acabada.** Fitxers: `Part 1/Part1.html`, `Part1.css` i `Part1.js`.
 
### Què funciona
 
- **Nom i cognoms:** la funció `majusNom()` posa en majúscula la primera lletra de cada paraula i elimina els espais sobrants. `validaNom()` exigeix com a mínim un nom i un cognom, i que no hi hagi números.
- **Rang d'edats:** `validaEdat()` no deixa continuar si es manté l'opció «Selecciona una opció».
- **Codi postal:** `validaCodiPostal()` comprova que hi hagi exactament cinc dígits.
- **Correu electrònic:** `validaEmail()` comprova que hi hagi una sola `@`, text abans de l'arrova i com a mínim un punt després.
- **Contrasenya:** `validaContrasenya()` exigeix mínim 8 caràcters, una majúscula, una minúscula, dos dígits i un signe especial (`! @ # $ % & ?`).
- **Confirmació:** `validaConfirma()` comprova que coincideixi amb la contrasenya. Si es canvia la contrasenya, la confirmació es torna a comprovar.
- **Mostra / oculta:** cada camp de contrasenya té un botó per mostrar o amagar el text.
- **Privacitat:** `validaPrivacitat()` obliga a marcar la casella per poder enviar.
- **Validació progressiva i bloqueig de camp:** els camps es validen mentre s'escriu i en sortir-ne. Si un camp és incorrecte, el focus hi torna i no es pot avançar fins que es corregeix.
- **Esborrar:** restableix els camps, les seleccions, els missatges i els resultats.
- **Enviar:** comprova tots els camps. Si tot és correcte, mostra «Compte creat correctament» amb un resum de les dades, **sense les contrasenyes**. Si hi ha errors, mostra una llista amb el que cal corregir.
 
---
 
## Part 2  Anàlisi de dades obertes
 
**Estat: acabada.**
 
### Origen del codi de partida
 
El codi inicial prové del repositori del professorat:
<https://github.com/MarcEsteve/projecte-final-pai>
 
Aquests fitxers s'han incorporat **sense modificar-los**:
 
- `index.html` (estructura i menú)
- `js/script.js` (càrrega del CSV, array global `obj` i funció `creaFormulari()`)
- `css/style.css` (estils inicials)
 
El treball propi de l'equip és només als fitxers indicats per l'enunciat:
 
- `js/estudiants.js`: resolució dels exercicis.
- `css/estudiants.css`: estils dels resultats.
 
Les dades són el CSV oficial de 2025 d'Open Data BCN (*Accidents segons causa conductor*), descarregat pel nostre equip. El fitxer CSV no s'inclou al repositori.
 
### Què funciona
 
| Apartat | Funció | Descripció | Estat |
|---|---|---|---|
| 2.1 | `exercici01()` | Mostra el nombre total de registres (`obj.length`). | Fet |
| 2.2 | `exercici02()` | Compta els accidents per dia de la setmana i mostra el dia amb més accidents. | Fet |
| 2.3 | `exercici03()` | Compta els accidents per districte i genera una llista HTML. Els registres amb districte `-1` es mostren com a «Districte desconegut». | Fet |
| 2.4 | `exercici04()` | Crida `creaFormulari()` i afegeix un `eventListener` (`change`) al selector per mostrar el total del districte triat. | Fet |
| 2.5 | `css/estudiants.css` | Més de cinc regles CSS pròpies: títols, llista de districtes, `:hover`, districte desconegut i línia de resultat. | Fet |
 
Tots els resultats es calculen a partir de les dades carregades, sense valors escrits a mà, i mostren un avís si encara no hi ha dades carregades.
 
Amb el CSV de 2025 els resultats són: **8072** registres, **dimecres** com a dia amb més accidents (1377) i l'**Eixample** com a districte amb més accidents (2009).
 
---
 
## Part 3  Web amb WordPress.com
 
**Estat: en procés.**
 
- Web WordPress.com: <https://onhohedellencar.wordpress.com/>
 
### Què funciona
 
- Hem creat el **domini** de la web a WordPress.com.
 
### Què queda pendent
 
- Completar la web: triar el tema, crear les pàgines i el menú, i publicar el contingut.
- Crear almenys dues categories i tres entrades amb text i imatges.
- Revisar el disseny i l'accessibilitat un cop hi hagi contingut.
 
---
 
## Part 4  Web amb HTML, CSS i JavaScript
 
**Estat: en procés.** Fitxers: `Part 4/`.
 
### Descripció de la web
 
Hem creat una guia de reciclatge anomenada **«A quin contenidor va?»**. L'usuari escriu el nom d'un objecte (per exemple, «ampolla de vidre») i la web li indica a quin contenidor ha de llençar-lo, amb una nota aclaridora quan cal.
 
Fitxers de la web:
 
- `index.html`: estructura de la pàgina.
- `style.css`: estils.
- `script.js`: lògica de la cerca i dels contenidors.
- `dades.js`: base de dades integrada (el contingut del CSV dins d'una constant `DADES_CSV`).
- `residus.csv`: font de les dades, amb les columnes `objecte`, `contenidor`, `nota` i `sinonims`.
 
### Què funciona
 
- **Base de dades integrada:** les dades es carreguen des de `dades.js`, de manera que no cal adjuntar cap fitxer i la web funciona en obrir l'`index.html` en local.
- **1006 objectes:** la base de dades és la fusió de dues llistes d'objectes, sense duplicats, més objectes afegits perquè hi hagi com a mínim un objecte per a **cada lletra de la A a la Z**.
- **Cerca tolerant:** `normalitza()` passa el text a minúscules, treu els accents i unifica els apòstrofs. També es poden fer servir els **sinònims** de la columna `sinonims`.
- **Resultats en dos grups:** `cercaObjecte()` separa les coincidències **exactes** de les **semblants**.
- **Targetes de resultat:** nom de l'objecte, insígnia amb el color i la icona del contenidor, i la nota si en té.
- **Suggeriments:** el camp de cerca té un `datalist` amb tots els objectes.
- **Exemples ràpids:** botons («pila», «diari»…) que omplen el camp i fan la cerca.
- **Quadrícula de contenidors:** vuit botons amb icona, descripció i nombre d'objectes. En prémer-ne un es mostren tots els objectes d'aquell contenidor, en columnes que s'adapten a l'ample de la pantalla (de 2 al mòbil fins a 7 a pantalles grans).
- **Missatges per a l'usuari:** avisos quan el camp està buit, quan encara no hi ha dades i quan no es troba cap resultat.
- **Disseny:** capçalera amb degradat, buscador en targeta, targetes amb vora de color, animacions suaus i disseny adaptable a mòbil.
 
### Què queda pendent
 
- Ampliar la web amb més pàgines o seccions navegables i un menú, amb continguts coherents amb la versió de WordPress.com (l'enunciat en demana almenys tres).
- Revisar les dades: comprovar que el contenidor de cada objecte és correcte (sobretot els afegits manualment) i els sinònims repetits entre objectes.
- Revisar l'accessibilitat i fer proves finals de la cerca amb diferents objectes, sinònims i escriptures.
- Mantenir `residus.csv` i `dades.js` iguals si es modifica alguna dada.
 
