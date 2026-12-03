# Projecte final PAI 2026–2027

Programació d'Aplicacions a Internet (Grau de Gestió de Ciutats Intel·ligents i Sostenibles, UAB)

**Lliurament 2 - 4 de desembre de 2026** 

## Equip

| Nom i cognoms | NIU |
|---|---|
| *[Clara Herraez Rodríguez]* | *[1790123]* |
| *[Míriam Gómez Casado]* | *[1797987]* |


- Web WordPress.com: *[URL del lloc]*

## Estat general del projecte

| Part | Contingut | Estat |
|---|---|---|
| 1 | Formulari i validacions amb JavaScript | En progrés |
| 2 | Anàlisi de dades obertes d'accidents de Barcelona | En progrés (2.1 i 2.2 fets) |
| 3 | Web amb WordPress.com | *[pendent]* |
| 4 | Web amb HTML, CSS i JavaScript | *[pendent]* |

---

## Part 1 · Formulari i validacions

### Fitxers


```
Part 1/
├── Part1.html
├── Part1.css
└── Part1.js
```

### Què funciona

- **Estructura del formulari (HTML):** tots els camps de l'enunciat, amb etiquetes (`label`) associades a cada camp, zones per als missatges d'error, botons «Mostra» per a les contrasenyes, checkbox de privacitat, botons d'enviar i d'esborrar, i una zona per al resum.
- **Nom i cognoms:** la funció `majusNom()` posa en majúscula la primera lletra de cada paraula i la resta en minúscula, i elimina els espais sobrants. `validaNom()` exigeix com a mínim un nom i un cognom, i que no hi hagi números.
- **Rang d'edats:** `validaEdat()` no deixa continuar si es manté l'opció «Selecciona una opció».
- **Codi postal:** `validaCodiPostal()` comprova que hi hagi exactament cinc caràcters i que tots siguin dígits.
- **Correu electrònic:** `validaEmail()` comprova que hi hagi una sola `@`, text abans de l'arrova i com a mínim un punt després.
- **Validació progressiva i bloqueig de camp:** els camps es validen mentre s'escriu i en sortir-ne. Si un camp és incorrecte, el focus hi torna i no es pot avançar fins que es corregeix.
- **Botó d'enviar (provisional):** comprova els camps que ja tenen validador i mostra un quadre amb els camps correctes i els incorrectes, a més de la consola.
- **Sense expressions regulars:** totes les validacions es fan amb `split`, `length`, bucles i comparacions de caràcters.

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

## Part 2 · Anàlisi de dades obertes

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

## Parts 3 i 4

*[Pendent d'omplir: URL de WordPress.com, temàtica escollida, estat de cada part i ubicació dels fitxers de la part 4.]*


