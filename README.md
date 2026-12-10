# Projecte final PAI 2026–2027

Programació d'Aplicacions a Internet (Grau de Gestió de Ciutats Intel·ligents i Sostenibles, UAB)

**Lliurament 2 - 4 de desembre de 2026** 

## Equip

| Nom i cognoms | NIU |
|---|---|
| *Clara Herraez Rodríguez* | *1790123* |
| *Míriam Gómez Casado* | *1797987* |


- Web WordPress.com: *https://onhohedellencar.wordpress.com/*

## Estat general del projecte

| Part | Contingut | Estat |
|---|---|---|
| 1 | Formulari i validacions amb JavaScript | En progrés |
| 2 | Anàlisi de dades obertes d'accidents de Barcelona | En progrés (2.1 i 2.2 fets) |
| 3 | Web amb WordPress.com | En progrés |
| 4 | Web amb HTML, CSS i JavaScript | *En progrés * |

---

## Part 1  Formulari i validacions




### Què funciona

- **Estructura del formulari (HTML):** tots els camps de l'enunciat, amb etiquetes (`label`) associades a cada camp, zones per als missatges d'error, botons «Mostra» per a les contrasenyes, checkbox de privacitat, botons d'enviar i d'esborrar, i una zona per al resum.
- **Nom i cognoms:** la funció `majusNom()` posa en majúscula la primera lletra de cada paraula i la resta en minúscula, i elimina els espais sobrants. `validaNom()` exigeix com a mínim un nom i un cognom, i que no hi hagi números.
- **Rang d'edats:** `validaEdat()` no deixa continuar si es manté l'opció «Selecciona una opció».
- **Codi postal:** `validaCodiPostal()` comprova que hi hagi exactament cinc caràcters i que tots siguin dígits.
- **Correu electrònic:** `validaEmail()` comprova que hi hagi una sola `@`, text abans de l'arrova i com a mínim un punt després.
- **Validació progressiva i bloqueig de camp:** els camps es validen mentre s'escriu i en sortir-ne. Si un camp és incorrecte, el focus hi torna i no es pot avançar fins que es corregeix.
- **Botó d'enviar (provisional):** comprova els camps que ja tenen validador i mostra un quadre amb els camps correctes i els incorrectes, a més de la consola.


### Funcions JavaScript principals

| Funció | Què fa |
|---|---|
| `majusNom(text)` | Formata el nom amb majúscula inicial a cada paraula. |
| `validaNom()`, `validaEdat()`, `validaCodiPostal()`, `validaEmail()` | Retornen `""` si el camp és vàlid o el missatge d'error. |
| `esDigit(c)` | Indica si un caràcter és un dígit (0–9). |
| `mostraEstat(id, missatge)` | Mostra o esborra l'error d'un camp i canvia les classes `valid` / `invalid`. |
| `validaCamp(id)` | Executa el validador d'un camp i mostra el resultat. |
| `alSortirDelCamp(id, e)` | Retorna el focus al camp si és incorrecte. |
| `connectaCamp(id, tipusEvent, abansDeValidar)` | Connecta els esdeveniments `blur` i `input` / `change` d'un camp. |

### Què queda pendent

- Validació de la **contrasenya** (mínim 8 caràcters, una majúscula, una minúscula, dos dígits i un signe especial).
- **Confirmació** de la contrasenya i botons de mostrar o ocultar el text.
- Validació del checkbox de **privacitat**.
- Funcionament complet del botó **Esborrar** (restablir camps, seleccions i missatges).
- **Resum final** de dades només quan tot és correcte, sense mostrar les contrasenyes.
- Millorar els estils CSS i revisar l'accessibilitat.

---

## Part 2  Anàlisi de dades obertes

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
| 2.1 | `exercici01()` | Mostra a `#resultats` el nombre total de registres (`obj.length`). | Fet |
| 2.2 | `exercici02()` | Compta els accidents per dia de la setmana, troba el dia amb més accidents i el mostra juntament amb el total. | Fet |

Els dos exercicis calculen el resultat a partir de les dades carregades, sense escriure valors fixos. Mostren un avís si encara no hi ha dades carregades. Cada exercici està connectat amb el seu enllaç del menú (`exer01`, `exer02`) mitjançant un `addEventListener` de tipus `click`.

### Què queda pendent

| Apartat | Tasca | Estat |
|---|---|---|
| 2.3 | `exercici03()`: comptar els accidents per districte i generar una llista HTML, incloent-hi el districte `-1` com a «desconegut». | Pendent (només hi ha la comprovació de dades i l'esdeveniment del menú) |
| 2.4 | `exercici04()`: fer funcionar el selector creat amb `creaFormulari()` i mostrar el total del districte triat amb un `eventListener`. | Pendent (només es crida `creaFormulari()`) |
| 2.5 | Almenys cinc regles CSS pròpies a `css/estudiants.css`. | En progrés (de moment, una regla: `.xifra-enquadrada`) |

---

## Part 3 

### Enllaç

- Web WordPress.com: <https://onhohedellencar.wordpress.com/>

### Què funciona

- Hem creat el **domini** de la web a WordPress.com.

### Què queda pendent

- Avançar en la **creació de la web**: triar el tema, crear les pàgines i el menú, i publicar el contingut.
- Revisar el disseny i l'accessibilitat un cop hi hagi contingut.


## Part 4

### Descripció de la web

Hem creat una guia de reciclatge anomenada **«A quin contenidor va?»**. L'usuari escriu el nom d'un objecte (per exemple, «ampolla de vidre») i la web li indica a quin contenidor ha de llençar-lo, amb una nota aclaridora quan cal.

Fitxers de la web:

- `index.html`: estructura de la pàgina.
- `style.css`: estils.
- `script.js`: lògica de la cerca.
- `residus.csv`: base de dades d'objectes, amb les columnes `objecte`, `contenidor`, `nota` i `sinonims`.

### Què funciona

- **Estructura (HTML):** capçalera, formulari de cerca amb `label` associada al camp, botó «Cerca», missatge d'estat (`role="status"`), zona de resultats i peu de pàgina.
- **Suggeriments:** el camp de text té una llista de suggeriments (`datalist`) amb tots els objectes del CSV.
- **Lectura del CSV:** `llegeixCSV()` converteix el text del fitxer en files i camps, i respecta els camps entre cometes que contenen comes (per exemple, `"desodorant, escuma, laca"`).
- **Cerca tolerant:** `normalitza()` passa el text a minúscules, treu els accents i unifica els apòstrofs, de manera que la cerca no depèn de com s'escrigui. També es poden fer servir els **sinònims** de la columna `sinonims`.
- **Resultats en dos grups:** `cercaObjecte()` separa les coincidències **exactes** (nom o sinònim) de les **semblants** (el text és dins del nom o al revés). Es mostren com a molt 10 exactes i 8 semblants.
- **Targetes de resultat:** cada objecte es mostra amb el seu nom, una insígnia amb el color del contenidor (gris, groc, blau, verd, marró, deixalleria, roba o farmàcia) i la nota, si en té.
- **Missatges per a l'usuari:** avisos quan el camp està buit, quan encara no hi ha dades carregades i quan no es troba cap resultat (en aquest cas suggereix consultar la deixalleria).
- **Càrrega del CSV:** `carregaCSV()` llegeix `residus.csv` automàticament amb `fetch`. Si falla, apareix un selector perquè l'usuari triï el fitxer a mà (`FileReader`).
- **Estils (CSS):** variables de color per a cada contenidor, targetes, insígnies i disseny adaptable a mòbil (`@media (max-width: 480px)`).

### Funcions JavaScript principals

| Funció | Què fa |
|---|---|
| `llegeixCSV(text)` | Converteix el text del CSV en un array de files, respectant les cometes. |
| `normalitza(text)` | Passa a minúscules, treu accents i unifica apòstrofs per comparar textos. |
| `creaLlistaResidus(files)` | Crea la llista d'objectes amb nom, contenidor, nota i claus de cerca (nom i sinònims). |
| `cercaObjecte(consulta)` | Retorna les coincidències exactes i les semblants. |
| `creaTargeta(residu)` | Crea l'element HTML d'un resultat. |
| `mostraGrup(titol, llista, maxim)` | Mostra un grup de resultats amb el seu títol. |
| `mostraResultats()` | Gestiona la cerca i els missatges per a l'usuari. |
| `ompleSuggeriments()` | Omple el `datalist` amb els noms dels objectes. |
| `dadesCarregades(text)` | Guarda les dades llegides i actualitza l'estat. |
| `carregaCSV()` | Carrega `residus.csv` automàticament o activa la càrrega manual. |

### Què queda pendent

- **Integrar el CSV dins de la web**, perquè no s'hagi de carregar cada vegada ni calgui el selector manual.
- Revisar i netejar les dades del CSV (duplicats, noms repetits o inconsistències entre files).
- Millorar els estils CSS i revisar l'accessibilitat.
- Fer proves finals de la cerca amb diferents objectes, sinònims i escriptures.

