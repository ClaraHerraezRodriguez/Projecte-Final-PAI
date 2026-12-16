// DADES INTEGRADES A LA WEB: CÒPIA DEL CONTINGUT DE residus.csv
// (FUSIÓ DE residus.csv I residus1.csv, MÉS OBJECTES NOUS)
// SI ES MODIFICA residus.csv, CAL ACTUALITZAR TAMBÉ AQUEST TEXT.
const DADES_CSV = `objecte,contenidor,nota,sinonims
abric,roba,net,
àcid,deixalleria,especial,
aerosol amb restes,deixalleria,pintura,
aerosol buit,groc,"desodorant, escuma, laca",esprai;spray
afaitadora elèctrica,deixalleria,RAEE,
afilallapis,gris,plàstic,
agenda,blau,sense tapes de plàstic,
agitador de cafè,gris,plàstic o fusta,
agulla,gris,embolicar bé,agulles
aire condicionat,deixalleria,RAEE,
albercoc,marro,restes o sobres,
albergínia,marro,restes o sobres,
alfàbrega,marro,restes o sobres,
all,marro,restes o sobres,
altaveu,deixalleria,RAEE,
alvocat,marro,restes o sobres,
amanida,marro,restes o sobres,
ametlles,marro,restes o sobres,
ampolla d'aigua amb tap,groc,"plàstic, buida",
ampolla d'aigua de vidre,verd,aigua,aigua
ampolla d'oli,verd,vidre,oli
ampolla de cava,verd,vidre,cava
ampolla de cervesa,verd,vidre,
ampolla de gas,deixalleria,butà,butà
ampolla de kombucha,verd,vidre,
ampolla de licor,verd,vidre,licor;whisky;ginebra
ampolla de llet,verd,vidre,
ampolla de llet de vidre,verd,vidre,llet
ampolla de plàstic,groc,"aigua, refresc, suc",ampolla;pet
ampolla de refresc,verd,vidre,
ampolla de rom,verd,vidre,
ampolla de salsa,verd,vidre,
ampolla de sidra,verd,vidre,sidra
ampolla de suc,verd,vidre,suc
ampolla de vermut,verd,vidre,vermut
ampolla de vi,verd,vidre,
ampolla de vidre,verd,"vi, cava, cervesa, oli",ampolla;vi;cava;cervesa
ampolla de vinagre,verd,vidre,
ampolla de vodka,verd,vidre,
ampolla de whisky,verd,vidre,
ampolla tèrmica,gris,metall i plàstic,
anell,gris,plàstic,
anticongelant,deixalleria,especial,
aparell elèctric,deixalleria,"rentadora, nevera, forn, microones",electrodomèstic;rentadora;nevera
aparell electrònic,deixalleria,"televisor, ordinador, mòbil",tele;televisor;ordinador;mòbil
aparell petit,deixalleria,deixalleria,
api,marro,restes o sobres,
aposit,gris,cura,
apunts,blau,fulls,
armari,deixalleria,voluminós,
arròs,marro,restes o sobres,
arròs bullit,marro,restes o sobres,
aspiradora,deixalleria,RAEE,
assecador de cabell,deixalleria,RAEE,
auriculars,deixalleria,RAEE,
avellanes,marro,restes o sobres,
baieta,gris,bruta,
banyador,roba,net,
banyera,deixalleria,runa,
barba,gris,afaitat,
barra de cola,gris,plàstic,
barret,roba,barret,gorra
bàscula,deixalleria,RAEE,
bastonet d'orelles,gris,cotó,bastonets
bata d'un sol ús,gris,tèxtil,
batedora,deixalleria,RAEE,
bateria de cotxe,deixalleria,bateria,
bateria de litio,deixalleria,RAEE,
bateria de mòbil,deixalleria,bateria,
bateria externa,deixalleria,RAEE,powerbank
biberó,gris,plàstic,
bicicleta,deixalleria,vella,bici
bidó d'oli,groc,buit,
bidó de plàstic,groc,petit i buit,
bidó petit de plàstic,groc,"aigua, detergent",bidó
blat,marro,restes o sobres,
bolets,marro,crus o cuinats,bolet
bolígraf,gris,va a resta,
bolígraf de tinta,gris,plàstic,
bolígraf gel,gris,plàstic,
bolleria,marro,restes o sobres,
bolquer,gris,infantil o d'adult,pañal;bolquers
bolsa d'aspirador,gris,brossa,
bolsa de te,gris,només si és tèxtil o plàstic,
bombeta,deixalleria,"LED, baix consum, halògena",llum;bombeta
bombeta de cotxe,deixalleria,especial,
bombona de butà,deixalleria,especial,
bossa compostable,marro,compostable certificada,
bossa d'aperitius,groc,plàstic,
bossa d'aspiradora,gris,brossa,
bossa d'escombraries,gris,bruta,
bossa d'escombraries buida,groc,plàstic net,bossa
bossa d'infusió,marro,"te, poleo, camamilla",te;infusió
bossa de caca,gris,plàstic,
bossa de cartró,blau,paper,
bossa de congelats,groc,plàstic,congelats
bossa de farina de paper,blau,paper,
bossa de farina de plàstic,groc,plàstic,
bossa de fems de gos,gris,plàstic,
bossa de forn,blau,paper,
bossa de fruita seca,groc,plàstic,
bossa de gel,groc,plàstic net,gel
bossa de gelat,gris,plàstic,
bossa de la bugaderia,groc,plàstic,
bossa de mà,roba,bossa,motxilla
bossa de nadó,gris,plàstic,
bossa de nadons,groc,plàstic,
bossa de net,groc,plàstic de la compra,
bossa de pa,groc,plàstic,
bossa de pa de motlle,groc,plàstic,pa
bossa de pa de paper,blau,paper,
bossa de paper,blau,"compra, forn",bossa
bossa de paper amb plàstic interior,groc,"cafè, pinsos",
bossa de pasta,groc,"arròs, llegums",bossa
bossa de pasta fresca,groc,plàstic,
bossa de patates,groc,"snacks, aperitius",bossa d'aperitius;xips
bossa de patates fregides,groc,plàstic,
bossa de pinso,groc,plàstic net,pinso
bossa de pizza,blau,cartró net,
bossa de plàstic,groc,bossa de supermercat,bossa
bossa de plàstic reutilitzable,gris,plàstic,
bossa de rentadora,gris,plàstic,
bossa de roba,roba,tèxtil,
bossa de roba de plàstic,groc,plàstic,
bossa de sal de plàstic,groc,plàstic,
bossa de sucre de paper,blau,paper,
bossa de sucre de plàstic,groc,plàstic,
bossa de supermercat,groc,plàstic,
bossa de te,gris,plàstic,
bossa de te de paper,marro,sense grapa ni fil,
bossa de te de plàstic,gris,,
bossa de tela,roba,neta,
bossa de verdura envasada,groc,plàstic,
bossa de xuxes,groc,plàstic,
bossa tèrmica,gris,especial,
bosses compostables,marro,certificades,bossa compostable
bosseta de cafè,groc,càpsula de plàstic o alumini,càpsula de cafè;capsula
bota de goma,gris,calçat,
botes,roba,per parelles,
botifarra,marro,restes o sobres,
branca gran,deixalleria,poda,
branques petites,marro,restes o sobres,
brics,groc,"llet, suc, caldo, tomàquet",tetrabrik;tetra brik;brik
bròquil,marro,restes o sobres,
brossa de verdura,marro,cuinada,
brou,marro,restes o sobres,
brusa,roba,neta,
bufanda,roba,bufanda,
burilla,gris,"cigarreta, ben apagada",cigarro;burilles
cabell de pentinat,gris,pèl,
cabells,marro,poca quantitat,cabell
cable,deixalleria,elèctric,cables
cable elèctric,deixalleria,RAEE,
cacauets,marro,restes o sobres,
cadena,gris,metall petit,
cadira,deixalleria,voluminós,
cadira de jardí,deixalleria,voluminós,
cadira de nadó,deixalleria,plàstica,
cadira de plàstic,deixalleria,voluminós,
cafè,marro,restes o sobres,
cafetera,deixalleria,RAEE,
caixa d'arròs,blau,cartró,
caixa d'electrodomèstic,blau,cartró,
caixa d'ous,blau,cartró,ous
caixa de bombons,blau,cartró net,
caixa de calçat,blau,cartró,
caixa de cartró,blau,plegada,caixa;cartró
caixa de cereals,blau,cartró,cereals
caixa de cotó,blau,cartró,
caixa de detergent,blau,cartró,
caixa de ferro,deixalleria,metall gran,
caixa de formatge,blau,cartró,
caixa de galetes,blau,cartró,galetes
caixa de joguina,blau,cartró,
caixa de medicaments,blau,només la caixa i el prospecte,
caixa de mòbil,blau,cartró,
caixa de pasta,blau,cartró,
caixa de pastissos,blau,cartró net,
caixa de pizza,blau,"només si és neta; si és greixosa, a resta",pizza
caixa de sabates,blau,cartró,sabates
caixa de sucre,blau,cartró,
caixa de te,blau,cartró,te
caixa de tisanes,blau,cartró,
calamar,marro,restes o sobres,
calcetins,roba,per parelles,
caldo,marro,restes o sobres,
calendari,blau,paper,
càmera,deixalleria,RAEE,
camisa,roba,neta,
canelons,marro,restes o sobres,
cànem,marro,plantes verdes,
canonada,deixalleria,metall,
capsa de cartró,blau,neta,
capsa de llumins buida,gris,cartró,
càpsula,farmacia,medicament,
càpsula de cafè,groc,"nespresso, dolce gusto (sense restes)",nespresso
caramels sense embolcall,marro,sucre,caramel
carbassa,marro,verdura,
carbassó,marro,restes o sobres,
carcassa,gris,plàstic,
cargol,deixalleria,obra,
carn,marro,restes o sobres,
carn picada,marro,restes o sobres,
carpeta amb anelles,gris,plàstic i metall,
carpeta de cartolina,blau,sense anelles,
carpeta de cartró,blau,sense anelles,
carregador,deixalleria,"mòbil, ordinador",carregadors
carta,blau,paper,
cartell,blau,paper,
cartolina,blau,neta,cartolines
cartolina de colors,blau,neta,
cartró d'ous,blau,ous,
cartró de bric,groc,bric de llet,bric
cartró de mudança,blau,caixa,
cartró de pizza net,blau,net,
cartró de sabates,blau,net,
cartró ondulat,blau,caixes,
cartró plastificat,gris,laminat,
cartutx d'impressora,deixalleria,,
cartutx de gas,deixalleria,càmping,
cartutx de tinta,deixalleria,impressora,cartutx
cassets,deixalleria,plàstic,
cassette,gris,plàstic,
cassola,deixalleria,metall,
catàleg,blau,publicitat,
catalogo Ikea,blau,paper,
catifa gran,deixalleria,voluminós,
catifa petita,roba,neta,
cd,deixalleria,deixalleria,
CD o DVD,deixalleria,discs,cd;dvd
ceba,marro,restes o sobres,
cendra,marro,"freda, de barbacoa",
cendra calenta,gris,esperar que es refredi,
cendra de fusta freda,marro,poca quantitat,
cera,gris,espelma,
cera depilatòria,gris,tira,
ceràmica,gris,trencada,
ceràmica trencada,gris,ceràmica,
cereals,marro,restes o sobres,
cigrons,marro,restes o sobres,
ciment,deixalleria,runa,
cinta adhesiva,gris,rotllo,celo;cinta
cinta de cura,gris,cura,
cinta de embalar,gris,NO: va a resta,
cinta de màquina d'escriure,gris,tèxtil,
cinturó,roba,cinturó,
cirera,marro,restes o sobres,
cistell de plàstic,gris,plàstic,
cistella de plàstic de fruita,groc,plàstic,
civada,marro,restes o sobres,
clau,deixalleria,obra,
clavilles,deixalleria,RAEE,
clip,gris,metall petit,
closca d'ou,marro,ous,ou;ous
closca de fruits secs,marro,"nous, ametlles, cacauets, avellanes",nous;ametlla;avellana
closca de marisc,marro,"cloïsses, mexillons, gambes",marisc;musclos;cloïsses
closca de pipa,marro,fruits secs,pipes
closques,marro,restes o sobres,
coberts,deixalleria,metall,
coberts de plàstic d'un sol ús,groc,"forquilla, cullera",coberts
coca,marro,restes o sobres,
coco,marro,restes o sobres,
cogombre,marro,restes o sobres,
coixí,roba,net,
coixí de sofà,roba,net,
cola,groc,,adhesiu;pegament
cola de contacte,deixalleria,especial,
coliflor,marro,restes o sobres,
col·liri,farmacia,medicament,
comandament,deixalleria,RAEE,
còmic,blau,paper,
compàs,gris,escolar,
compost,marro,restes o sobres,
compresa,gris,higiene femenina,compreses
compresa de gasa,gris,higiene,gasa;cura
comprimit,farmacia,medicament,
congelador,deixalleria,RAEE,
consola,deixalleria,RAEE,
copa de vidre,gris,vidre domèstic,copa
cor de poma,marro,fruita,poma
corbata,roba,corbata,
corda,gris,fibra,
corda de saltar,gris,fibra,
cordill,gris,fibra,
corn flakes,marro,restes o sobres,
corretja de gos,gris,tèxtil,
cortina,roba,neta,cortines
cortina de tela,roba,neta,
cotó de pentinar,gris,higiene,
cotó fluix,gris,higiene,
cotó hidròfil,gris,"bolles, discos",cotó;discs desmaquilladors
cotxet,deixalleria,infantil,
crema catalana,marro,restes o sobres,
crema de verdures,marro,restes o sobres,
cremallera,gris,roba,
cristalleria,gris,vidre domèstic,
croissant,marro,restes o sobres,
croquetes,marro,restes o sobres,
cuajada,marro,restes o sobres,
cubell d'aigua petit,groc,plàstic envàs,cubell
cullera de fusta,gris,fusta,
cuscús,marro,restes o sobres,
dàtil,marro,restes de fruita,dàtils
depilador,gris,elèctric,
desatascador químic,deixalleria,desembussador,
desembussador,deixalleria,especial,
desodorant d'esprai,groc,envàs buit,
desodorant de barra,groc,envàs buit,stick
despertador,deixalleria,RAEE,
diari,blau,premsa,diaris;periòdic
diccionari,blau,treu-ne les tapes dures,enciclopèdia
disc de vinil,gris,plàstic,
disc dur,deixalleria,aparell electrònic,hdd
disfressa,roba,neta,
dissolvent,deixalleria,químic,
dolços,marro,"pastissos, galetes",pastís;galeta;pa de pessic
dònut,marro,restes de menjar,donut
dosificador de sabó,groc,"buit, de plàstic",dosificador
drap,gris,brut,
drap de neteja,gris,"brut, fet servir",drap
DVD,deixalleria,disc,
edredó,roba,net,
electrodoméstic petit,deixalleria,"batedora, assecador",assecador;batedora
embolcall de barreta,groc,plàstic,
embolcall de caramel,groc,plàstic,
embolcall de caramels,groc,plàstic,
embolcall de carn,groc,plàstic,
embolcall de formatge,groc,plàstic,
embolcall de galetes,groc,"plàstic de galetes, dolços",embolcall
embolcall de gelat,groc,plàstic,
embolcall de pa,groc,plàstic,
embolcall de paper,blau,net,
embolcall de pernil,groc,plàstic,
embolcall de plàstic de paquets,groc,plàstic,
embolcall de xocolata,groc,plàstic o alumini,
embolcall greixós,gris,alimentari,
embotit,marro,restes o sobres,
encenedor,gris,plàstic,
encens,gris,restes,
enciam,marro,restes o sobres,
entrada impresa,blau,paper,
envàs d'olis essencials,groc,buit,
envàs d'ous de plàstic,groc,ous,
envàs de bolquers,groc,plàstic,
envàs de bossa de cafè,groc,plàstic o alumini,cafè
envàs de colònia de plàstic,groc,buit,
envàs de crema solar,groc,buit,crema solar
envàs de desodorant,groc,"roll-on, stick, aerosol buit",desodorant
envàs de dolços,groc,plàstic transparent,
envàs de fertilitzant,groc,buit,
envàs de fregall,groc,plàstic,
envàs de fruita de plàstic,groc,safata o cistella,
envàs de gel de dutxa,groc,buit,
envàs de gelat,groc,cubell de plàstic,gelat
envàs de iogurt líquid,groc,plàstic,
envàs de lleixiu,groc,plàstic buit,lleixiu;lejía
envàs de llet,groc,brics o plàstic,llet
envàs de maionesa,groc,plàstic o tub,
envàs de maquillatge,groc,plàstic envàs,maquillatge
envàs de margarina,groc,plàstic,
envàs de medicament,farmacia,amb restes,
envàs de papes,groc,plàstic,
envàs de pastilles,groc,plàstic buit,
envàs de pizza congelada,groc,només el plàstic; el cartró al blau,
envàs de pizza de cartró amb plàstic,groc,separar els materials,
envàs de plats cuinats,groc,plàstic o alumini,
envàs de salsa,groc,"ketchup, maionesa, mostassa",ketchup
envàs de suavitzant,groc,plàstic buit,
envàs de tovalloletes,groc,plàstic,
envàs de vaporitzador,groc,buit,
envàs de verdura envasada,groc,bossa o safata,
envàs de vidre,verd,"general, buit i sense tap",vidre
envàs de xampú,groc,buit,
escalfador,deixalleria,RAEE,
escombra,gris,neteja,
escombraries de jardí petites,marro,petites,
escopinya,marro,restes o sobres,
escorça de fruita,marro,restes o sobres,
escudella,marro,restes o sobres,
escuradents,marro,fusta,
esmalt d'ungles,deixalleria,,laca d'ungles
espaguetis,marro,restes o sobres,
esparadrap,gris,cura,
espècies,marro,restes o sobres,
espelma,gris,cera,espelmes
espinacs,marro,restes o sobres,
espines de peix,marro,peix,
esponja,gris,"cuina, bany",esponja
esquís,deixalleria,esport,
estofat,marro,restes o sobres,
estovalles,gris,brutes o trencades,
estufa,deixalleria,RAEE,
etiqueta de paper,blau,neta,
examen,blau,paper,
excrement de gos,gris,bossa tancada,
excrements d'animals,gris,en bossa tancada,caca;gos;gat
extintor,deixalleria,buit,
factura,blau,paper,
faldilla,roba,neta,
farigola,marro,restes o sobres,
farina,marro,restes o sobres,
fems,marro,restes o sobres,
ferralla,deixalleria,metall,metall
fetge,marro,restes o sobres,
fideus,marro,restes o sobres,
figa,marro,restes o sobres,
fil dental,gris,higiene,
filferro de cava,groc,morrió,morrió
film de plàstic,groc,de la compra,film
film plàstic,groc,de cuina,
film transparent,groc,"film de cuina, embolcall",paper film
filtre d'aigua,gris,brossa,
filtre d'aire,gris,domèstic,
filtre d'oli,deixalleria,especial,
filtre de cafè,marro,paper,filtre
filtre de cafè de paper,marro,paper,
filtre de cafetera,gris,brossa,
finestra,deixalleria,voluminós,
flam,marro,restes o sobres,
flascó d'esmalt,deixalleria,,
flascó d'essència,verd,vidre,
flascó d'oli essencial,verd,vidre,
flascó de detergent,groc,"bugada, rentavaixelles",detergent
flascó de perfum,verd,només vidre i buit,perfum;colònia
flascó de perfum de plàstic,groc,buit,
flascó de plàstic,groc,"xampú, gel, suavitzant, bugada",bote;flascó
flascó de vidre,verd,"medicina, cosmètic (sense tapa)",flascó
flascó de vidre de perfum,verd,buit,
flors,marro,"marcides, ram",flor;ram
fluorescent,deixalleria,tub,tub fluorescent
formatge,marro,resta de formatge,formatge
forn,deixalleria,RAEE,
fotocòpies,blau,paper,
fregall,gris,cuina,
fregona,gris,neteja,
fruita,marro,restes o sobres,
fruita podrida,marro,fruita,
fruits secs,marro,restes o sobres,
full de paper,blau,"impressió, escriure",full;folio;paper de impressora
fulles,marro,restes o sobres,
fulles seques,marro,poques; petites,fulla
fulletó,blau,"publicitat, propaganda",fulletons;publicitat
funda nòrdica,roba,neta,
fusta,deixalleria,"taulons, palets",palet;taulons
fusta tractada,deixalleria,runa,
galeta,marro,restes o sobres,
galleda,gris,plàstic,
galtes d'ou,marro,restes o sobres,
gamba,marro,restes o sobres,
ganivet,gris,embolicar bé abans,ganivets
garlanda de llums,deixalleria,RAEE,
garrafa d'aigua,groc,plàstic,
garrafa d'oli,groc,plàstic,
garrafa de lleixiu,groc,plàstic,
garrafa de plàstic,groc,buida,garrafa
gel de dutxa buit,groc,,gel;xampú
gelat,marro,restes o sobres,
gelatina,marro,postres,
gerro de ceràmica,gris,trencat,
gerro de vidre,gris,,
gespa,marro,restes o sobres,
globus,deixalleria,goma,
globus de llum,deixalleria,llum,
goma,gris,escola,
goma d'esborrar,gris,goma,
gorra d'un sol ús,gris,tèxtil,
gorro,roba,net,
got de cartró de cafè,gris,cartró amb plàstic,
got de paper,gris,cartró,
got de plàstic d'un sol ús,groc,net,got;gots
got de vidre,gris,vidre domèstic,got
got reutilitzable de plàstic,gris,plàstic,
gotes,farmacia,medicament,
gots de ceràmica,gris,trencat,
grapa,gris,metall petit,
greix,marro,restes o sobres,
guacamole,marro,restes o sobres,
guant de jardí,gris,tèxtil,
guants,roba,per parelles,
guants de goma,gris,neteja,
guants de làtex,gris,d'un sol ús,guants
guants de llana,roba,guants,
guisat,marro,restes o sobres,
guix,deixalleria,runa,
hamaca,deixalleria,objecte voluminós,gandula
hamburguesa,marro,restes o sobres,
herba tallada,marro,poca quantitat,gespa;herba
herbes aromàtiques,marro,restes o sobres,
herbicida,deixalleria,especial,
heura,marro,restes de planta,hedera
hidrolavadora,deixalleria,aparell elèctric,pressió
hummus,marro,restes o sobres,
imant,gris,,iman
impermeable,roba,net,
impressora,deixalleria,RAEE,
infusió,marro,restes o sobres,
inhalador,farmacia,medicament,
inodor,deixalleria,runa,
insecticida,deixalleria,químic,
interruptor,deixalleria,material elèctric,endoll
invitació,blau,paper,targeta
iogurt,marro,restes o sobres,
iogurt caducat,marro,buidar l'envàs a l'orgànica,iogurt
jaqueta,roba,abric,abric;jaqueta
jersei,roba,llana o cotó,
joguina,gris,plàstica o de peluix,joguines;peluix;nina
joguina d'animals,gris,plàstic,
joguina de gos,gris,plàstic,
joguina de peluix,roba,neta,
joguina de plàstic,gris,joguina,
joguina gran,deixalleria,plàstica,
julivert,marro,restes o sobres,
kebab,marro,restes de menjar,durum
ketchup,marro,restes o sobres,
kiwi,marro,restes o sobres,
lámina d'alumini,groc,paper d'alumini,
làmpada,deixalleria,RAEE,
làmpada incandescent,deixalleria,deixalleria,
lavabo,deixalleria,runa,
líquid de frens,deixalleria,especial,
llanceta,farmacia,punt SIGRE,
llapis,gris,fusta,
llauna d'atún,groc,llauna de conserva,tonyina
llauna d'oli,groc,buida,oli
llauna d'oli d'oliva,groc,metall,
llauna d'olives,groc,llauna de conserva,
llauna de cervesa,groc,beguda,
llauna de colacao,groc,metàl·lica,
llauna de conserva,groc,"tonyina, tomàquet, mongetes",conserva
llauna de galetes,groc,metàl·lica,
llauna de llet condensada,groc,metàl·lica,
llauna de pintura buida,groc,"només si és totalment buida; amb restes, a deixalleria",
llauna de refresc,groc,beguda,llauna;cervesa
llauna de sardines,groc,llauna de conserva,
llavor,marro,fruita,
llavors,marro,fruita,pinyols
llegums,marro,restes o sobres,
lleixiu concentrat,deixalleria,especial,
llenceria,roba,neta,roba interior
llenceria trencada,gris,tèxtil,
llençol,roba,net,llençols
llenties,marro,restes o sobres,
llet,marro,vessar o caducada (sense envàs),llet
llevat,marro,restes o sobres,
llibre,blau,sense tapes dures si es pot,llibres
llibre de lectura,blau,paper,
llibre de text,blau,paper,
llibreta,blau,sense espiral metàl·lica,quadern;libreta
llima d'ungles,gris,cartró o metall,
llimona,marro,restes o sobres,
llit,deixalleria,voluminós,
llum de vela,gris,vela,
llum led,deixalleria,RAEE,
llumí,gris,fusta,
llumins,deixalleria,cartró i fòsfor,
macarrons,marro,restes o sobres,
maduixa,marro,restes o sobres,
magrana,marro,restes o sobres,
maionesa,marro,restes o sobres,
maleta,roba,,
malla de fruita,groc,plàstic,xarxa;malla
mandarina,marro,restes o sobres,
mànega,gris,goma,
mango,marro,restes o sobres,
manta,roba,neta,mantes
mantega,marro,restes o sobres,
mantó,roba,net,
manual d'instruccions,blau,paper,
maquillatge,gris,restes,
maquinilla d'afaitar,gris,plàstica,maquineta;rasuradora
maquinilla d'afaitar d'un sol ús,gris,plàstic,
marisc,marro,restes o sobres,
marro de cafè,marro,cafè,cafè
marro de te,marro,te,
mascareta,gris,d'un sol ús,mascaretes
massa de pizza,marro,restes o sobres,
matalàs,deixalleria,llit,matalassos
mató,marro,restes o sobres,
medicament,farmacia,farmàcia,
medicament caducat,farmacia,"pastilles, xarop, pomades",medicaments;pastilles;xarop
mel,marro,restes o sobres,
melmelada,marro,restes o sobres,
meló,marro,restes o sobres,
menjar caducat,marro,restes o sobres,
menjar cuinat,marro,"arròs, pasta, llegums, sopa",menjar;arròs;pasta;sobres
menjar de mascota,marro,restes o sobres,
menjar passat,marro,restes o sobres,
menta,marro,restes o sobres,
microones,deixalleria,electrodomèstic,
mirall,deixalleria,vidre,
mirall trencat,gris,espill,
mitjó trencat,gris,tèxtil,
mitjons,roba,per parelles,mitjó
mòbil,deixalleria,RAEE,telèfon
moble,deixalleria,voluminós,
mobles,deixalleria,"armari, cadira, taula",moble;armari;sofà;cadira
mocador,roba,net,
mocador de tela,roba,net,
mongetes,marro,restes o sobres,
moniato,marro,restes o sobres,
moqueta,deixalleria,voluminós,
mostassa,marro,restes o sobres,
moto,deixalleria,restes,
motxilla,roba,neta,
musclo,marro,restes o sobres,
nap,marro,restes de verdura,
nata,marro,restes o sobres,
nata muntada,marro,restes o sobres,
nectarina,marro,restes de fruita,
nespra,marro,restes de fruita,nespla
neumàtics,deixalleria,pneumàtics,pneumàtic;roda
nevera,deixalleria,RAEE,
neveres,deixalleria,electrodomèstic,
notes adhesives,blau,paper,
nous,marro,restes o sobres,
novel·la,blau,llibre sense tapes dures,novela
nyoquis,marro,restes o sobres,
oli,marro,restes o sobres,
oli de cuina,deixalleria,en ampolla tancada,oli
oli de motor,deixalleria,motor,
olives,marro,restes o sobres,
olla,deixalleria,metall,
ordi,marro,restes o sobres,
ordinador de sobretaula,deixalleria,RAEE,
os de pell,gris,mascota,
ossos,marro,"aviram, carn, peix",os
ous,marro,restes o sobres,
pa,marro,sec o florit,pa
pa ratllat,marro,restes o sobres,
pa sec,marro,restes o sobres,
paella,deixalleria,metall,
palet de fusta,marro,no: deixalleria,
palet de fusta petit,marro,fusta,
palet de gelat,gris,fusta,
palet de gelat de fusta,marro,fusta,
palla,marro,restes o sobres,
palla de mascota,marro,restes o sobres,
palleta de beure,gris,plàstic,
palletes de beure,groc,plàstic,palleta;canya
pantalla,deixalleria,RAEE,monitor
pantalla de lampada,deixalleria,llum,
pantalons,roba,pantalons,texans;vaquers;pantalon
paper autocopiatiu,gris,paper especial,
paper d'alumini,groc,net o amb poques restes,alumini
paper d'alumini brut,gris,menjar,
paper d'embalar,blau,net,embalatge
paper d'embalar de regal,gris,metal·litzat,
paper d'embolicar,blau,sense purpurina,
paper d'embolicar bombons,groc,metàl·lic o plàstic,caramel
paper de calcar,gris,especial,
paper de caramel,gris,metal·litzat,
paper de colors,blau,manualitats,
paper de cuina brut,marro,"tovalloles, tovalloles de paper",paper de cuina;tovalló
paper de cuina net,blau,net,
paper de diari,blau,net,diari
paper de diari brut de menjar,marro,brut,
paper de dibuix,blau,net,
paper de forn,gris,va a resta,
paper de la carnisseria,blau,net,
paper de regal,blau,"sense plàstic, sense purpurina",embolcall regal
paper de seda,blau,net,seda
paper de vàter,gris,usat,
paper de vàter usat,gris,usat,
paper encerat,gris,encerat,
paper greixós,gris,menjar,
paper higiènic,gris,usat,
paper kraft,blau,embalar,
paper pautat,blau,full,
paper pintat,blau,retalls de paper,
paper plastificat,gris,plastificat,
paper plata,groc,net,plata
paper reciclat,blau,paper,
paper tèrmic,gris,tiquet,
paper triturat,blau,bossa tancada,triturat
paperina,gris,greixosa,
paperina de cartró,blau,neta,
parabrisa,deixalleria,vidre,
paraigua,deixalleria,vell,paraigües
parquet,deixalleria,runa,
pasta,marro,restes o sobres,
pastanaga,marro,restes o sobres,
pastanagues,marro,restes o sobres,
pastilla,farmacia,medicament,
pastís,marro,restes o sobres,
patata,marro,restes o sobres,
patinet,gris,petit,
patinet elèctric,deixalleria,RAEE,
pebrot,marro,restes o sobres,
peça de lego,gris,plàstic,lego
pegatina,gris,etiqueta,adhesiu
peix,marro,restes o sobres,
pèl d'animal,gris,restes,
pela de patata,marro,restes o sobres,
pela de taronja,marro,fruita,taronja;mandarina;llimona
pell de plàtan,marro,fruita,plàtan;banana
pell de pollastre,marro,restes o sobres,
peluix,roba,net,
peluix trencat,gris,joguina,
penjador de metall,gris,metall,
penjador de plàstic,gris,plàstic,
penjador de roba,gris,"plàstic, ferro",penjador;percha
pera,marro,restes o sobres,
pernil,marro,restes o sobres,
persiana,deixalleria,voluminós,
pijama,roba,net,
pijama trencat,gris,tèxtil,
pila,deixalleria,piles i bateries,piles;bateries
pilota,gris,plàstica,
pilota de futbol,gris,plàstica,
pinça,gris,metall petit,
pinces de roba,gris,fusta o plàstic,
pinso humit,marro,restes o sobres,
pinta,gris,plàstic,
pintallavis,gris,maquillatge,
pintura,deixalleria,pots amb restes,pots de pintura
pinya,marro,restes o sobres,
pinyols d'oliva,marro,olives,oliva
pinzell de maquillatge,gris,maquillatge,
pinzell de pintura,gris,brut,
pipes,marro,restes o sobres,
piscina inflable,deixalleria,voluminós,
pistola de dosificar sabó,groc,plàstic,
pizza,marro,restes o sobres,
plantes,marro,restes o sobres,
planxa,deixalleria,elèctrica,
planxa de cabell,deixalleria,RAEE,
planxa de planxar,deixalleria,RAEE,
plàstic de bombolles,groc,embalatge,plàstic bombolles;bubble wrap
plàstic no envàs,gris,"joguines, cubells, cintes",plàstic
plat de cartró brut,gris,menjar,
plat de ceràmica,gris,trencat,
plat de plàstic d'un sol ús,groc,net,plat
plat de plàstic reutilitzable,gris,plàstic,
plat trencat,gris,ceràmica o porcellana,plat;tassa
plàtan,marro,restes o sobres,
ploma,gris,restes,
plomes,gris,restes,
pneumàtic,deixalleria,especial,
poda,deixalleria,branques grans,branques;llenya
pollastre,marro,restes o sobres,
pols,gris,casa,
pols d'aspiradora,gris,bossa o contingut,pols
pols de cafè,marro,cafè,
pols de rentavaixelles,gris,restes,
poma,marro,restes o sobres,
pomada,farmacia,restes,crema medicinal
pop,marro,restes o sobres,
porc,marro,restes o sobres,
porcellana,gris,trencada,
porro,marro,restes o sobres,
porta,deixalleria,voluminós,
portàtil,deixalleria,RAEE,ordinador
post-it,gris,paper adhesiu,
postal,blau,paper,
pòster,blau,paper,
pot d'espàrrecs,verd,vidre,
pot d'espècies,groc,plàstic o metàl·lic,espècies
pot d'olives,verd,vidre,
pot d'olives de vidre,verd,buit,
pot de cacau,verd,vidre,
pot de cacauet,verd,vidre,
pot de cafè,verd,vidre,
pot de cafè soluble,verd,vidre,cafè
pot de cogombrets,verd,vidre,
pot de comida de nadó,verd,vidre,potet
pot de confitura,verd,vidre,confitura
pot de conserves,verd,vidre,
pot de conserves de vidre,verd,pots,
pot de cosmètics,verd,vidre,
pot de crema,groc,plàstic buit,
pot de crema de vidre,verd,vidre,
pot de iogurt,groc,plàstic,iogurt;gots
pot de iogurt de vidre,verd,vidre,
pot de mel,verd,vidre,mel
pot de melmelada,verd,vidre,
pot de melmelada de plàstic,groc,buit,melmelada
pot de menjar de nadó,verd,vidre,
pot de mermelada,verd,vidre,
pot de mostassa,verd,vidre,
pot de pastilles,groc,plàstic buit,
pot de pesto,verd,vidre,
pot de pintura,deixalleria,deixalleria,
pot de plàstic,groc,"cremes, postres, conserves",pot
pot de salsa de vidre,verd,"tomàquet, maionesa",salsa
pot de test de plàstic,gris,plàstic,
pot de tomàquet,verd,vidre,
pot de vidre,verd,"melmelada, conserves, iogurt",pot;melmelada
pot de vidre de conserva,verd,verdures,conserva
pot de vitamines,groc,plàstic buit,
preservatiu,gris,higiene,condó
préssec,marro,restes o sobres,
prestatgeria,deixalleria,voluminós,
prospecte,farmacia,NO: blau,
prospecte de medicament,blau,paper,
puré,marro,restes o sobres,
pyrex,gris,vidre de forn,
quadre,deixalleria,objecte voluminós,marc
quiche,marro,restes de menjar,quitxe
quimono,roba,net o usat,kimono
quinoa,marro,restes o sobres,
ràdio,deixalleria,RAEE,
radiografia,deixalleria,plàstic,
raïm,marro,restes o sobres,
rajola,deixalleria,,
raspall de cabells,gris,plàstic,pinta;pinta
raspall de dents,gris,va a resta,
raspall de dents elèctric,deixalleria,RAEE,
ratolí,deixalleria,RAEE,
rebut de paper,blau,paper no tèrmic,
recollidor,gris,neteja,
regadora,gris,plàstic,
regla,gris,plàstic,
reixeta de ventilador,deixalleria,plàstic,
rellotge electrònic,deixalleria,RAEE,
remolatxa,marro,restes o sobres,
rentadora,deixalleria,RAEE,
rentadora trencada,deixalleria,RAEE,
rentamans,deixalleria,runa,
rentaplats,deixalleria,RAEE,
residus de cuina,marro,general,restes;resta de menjar
resta de carn,marro,fresca o cuinada,carn;pollastre
resta de peix,marro,"escates, espines, cap",peix;espina;gamba
restes de fregar,gris,brossa,
restes de fruita,marro,"pela, closca, pinyols",fruita;pela;pinyol
restes de menjar,marro,restes o sobres,
restes de neteja,gris,brossa,
restes de poda,deixalleria,poda,
restes de poda petites,marro,petites,poda
restes de verdura,marro,"tiges, fulles, pela",verdura;hortalissa
retolador,gris,plàstic,
revista,blau,premsa,revistes
roba bruta de pintura,gris,tèxtil,
roba d'un sol ús,gris,tèxtil,
roba de bany,roba,banyador,banyador
roba de bebè,roba,neta,
roba de llit,roba,neta,
roba de treball,roba,neta,
roba esportiva,roba,neta,
roba interior,roba,neta,
roba trencada,gris,tèxtil,
robot de cuina,deixalleria,RAEE,
romaní,marro,restes o sobres,
rotllo de cartró,blau,paper,
rotulador,gris,plàstic,
router,deixalleria,RAEE,
runa,deixalleria,obres menors,runa
sabata de pell,gris,calçat,
sabata trencada,gris,no va a la roba,sabates
sabates,roba,per parelles,calçat;sabata
sabatilles,roba,per parelles,
sac d'aspirador,gris,brossa,
sac de dormir,roba,net,
safata d'alumini,groc,buida,paper d'alumini safata
safata d'alumini bruta,gris,menjar,
safata de cartró,blau,"fruita, sense plàstic",
safata de gelat,groc,plàstic,
safata de pastes,groc,plàstic,pastes
safata de plàstic,groc,"carn, embotits, plats cuinats",safata
safata de porexpan,groc,"carn, peix, fruita",unicel;poliestirè
safata de vidre de forn,gris,vidre refractari,
sal,marro,menjar,
salsa,marro,restes o sobres,
salsitxa,marro,restes o sobres,
samarreta,roba,neta o usada,camiseta
sandàlia,gris,calçat,
sandàlies,roba,per parelles,
sanitari,deixalleria,runa,
seitan,marro,restes o sobres,
sèmola,marro,restes o sobres,
serradures,marro,de fusta no tractada,serradura
shorts,roba,neta,
silicona amb restes,deixalleria,especial,
síndria,marro,restes o sobres,
sobre,blau,"carta, sense plàstic",sobres
sobre amb finestreta,blau,plàstic de la finestra no importa,
sobre de paper,blau,carta,
sobre de salsa,groc,plàstic,
sobre de sopa,groc,plàstic,
sobre de sucre,groc,plàstic o paper plastificat,
sobre de xampú de mostra,groc,plàstic,
sobre individual de maionesa,groc,plàstic,
sobres de colors,blau,paper,
sofà,deixalleria,moble,
somier,deixalleria,voluminós,
sopa,marro,restes o sobres,
sorgo,marro,restes o sobres,
sorra,gris,petita quantitat,
sorra de gat,gris,"mineral, bossa tancada",sorra
sorra de gat orgànica,marro,"vegetal, no mineral",
sorra de piscina,gris,petita quantitat,
sucre,marro,menjar,
suro natural,marro,taps de suro,suro;tap de suro
talladora d'ungles,gris,metall,
tampó,gris,higiene femenina,tampons
tap d'ampolla,groc,plàstic o metall,
tap de bric,groc,plàstic,
tap de garrafa,groc,plàstic,
tap de got,gris,plàstic,
tap de rosca,groc,ampolles de plàstic o vidre,tap;taps
tap de suro natural,marro,suro,
tap de suro sintètic,groc,plàstic,tap
tapa metàl·lica,groc,pots de vidre,xapa;xapes;tapa
tapadora de plàstic,groc,"iogurt, pots",tapadora
targeta de felicitació,blau,sense purpurina,
taronges,marro,restes o sobres,
taronja,marro,restes o sobres,
tassa de ceràmica,gris,trencada,
tassa trencada,gris,ceràmica,
taula,deixalleria,voluminós,
tauler de fusta,deixalleria,fusta,
tauler de tallar,gris,plàstic o fusta,
tauleta,deixalleria,RAEE,tablet
tauleta de nit,deixalleria,voluminós,
te,marro,restes o sobres,
teclat,deixalleria,RAEE,
televisor,deixalleria,RAEE,
tenda de campanya,deixalleria,voluminós,
tensiòmetre,farmacia,RAEE,
termo,gris,metall i plàstic,
termòmetre,farmacia,digital o mercuri,
termòmetre de mercuri,deixalleria,mercuri,
termòmetre digital,farmacia,RAEE,
terra,deixalleria,jardineria,
terra de test,marro,petita quantitat,
terrissa,gris,trencada,
test de fang,deixalleria,jardineria,
test de fang trencat,deixalleria,,
test de plàstic,gris,plàstic,
tipp-ex,gris,plàstic,
tiquet de compra,gris,va a resta (paper tèrmic),
tira de cera,gris,depilació,
tira de glucosa,farmacia,punt SIGRE,
tiritas,gris,apòsit,
tisores,gris,metall,
tofu,marro,restes o sobres,
tomàquet,marro,restes o sobres,
tòner,deixalleria,impressora,toner
torradora,deixalleria,RAEE,
totxo,deixalleria,runa,
tovalló de paper brut,marro,paper,tovalló
tovalló de tela,roba,net,
tovallola,roba,neta,tovalloles
tovallola de bany,roba,neta,
tovallola de cuina,gris,usada,
tovallola de paper bruta,marro,menjar,
tovallola de platja,roba,neta,
tovalloleta higiènica,gris,higiene,
tovalloleta humida,gris,higiene,tovalloletes;toalleta
tríptic,blau,paper,
tronc,deixalleria,poda,
truita,marro,restes o sobres,
truita de patates,marro,restes o sobres,
tub de cartró,blau,rotllo de paper,
tub de crema,groc,"pasta de dents, crema, cola (buit)",tub
tub de crema solar,groc,buit,
tub de maquillatge,groc,buit,
tub de paper de cuina,blau,cartró,rotllo
tub de paper higiènic,blau,cartró,rotllo
tub de pasta de dents,groc,buit,dentifrici
tub de silicona buit,groc,només si és envàs,silicona
tub fluorescent,deixalleria,deixalleria,
tupper,gris,plàstic reutilitzable,tàper;tupperware
ulleres,gris,,gafes
ulleres de sol,gris,,gafes de sol
ungles,gris,retallades,
ungüent,farmacia,"pomada, porta-la a la farmàcia",
uniforme,roba,net o usat,uniformes
USB,deixalleria,aparell electrònic,pendrive;memòria usb
vaixella,gris,trencada,
vambes,roba,per parelles,sabatilles
vaporitzador,groc,buit,
vareta d'encens,gris,encens,
vaso de nadó,gris,plàstic,
vedella,marro,restes o sobres,
venda,gris,cura,
ventilador,deixalleria,RAEE,
verdura podrida,marro,verdura,
vernís,deixalleria,químic,
vestit,roba,net,
vestit de núvia,roba,net,
videocassette,gris,plàstic,
vidre de finestra,gris,trencat,vidres
vidre de taula,gris,vidre domèstic,
vidre pla,deixalleria,"finestra, miralls grans",vidre de finestra
vinagre,marro,restes o sobres,
vitamina,farmacia,caducada,vitamines
waffle,marro,restes de menjar,gofre
walkie-talkie,deixalleria,"aparell electrònic, treu-ne les piles",emissora;walkie
walkman,deixalleria,aparell electrònic,reproductor
webcam,deixalleria,aparell electrònic,càmera web
wok,deixalleria,metall,paella wok
xai,marro,restes o sobres,
xancleta,gris,calçat,
xapa d'ampolla,groc,metall,xapa
xarop,farmacia,medicament,
xeringa,farmacia,farmàcia o punt especial,
xocolata,marro,llaminadures sense embolcall,xocolata
xumet,gris,plàstic,
yerba mate,marro,restes d'infusió,mate
yo-yo,gris,joguina,ioiô
yogurtera,deixalleria,electrodomèstic petit,iogurtera
yuca,marro,restes vegetals,iuca;mandioca
zanahoria,marro,restes de verdura,
zapatillas,roba,en bon estat i lligades per parelles,
zinc,deixalleria,metall,planxa de zinc
zucchini,marro,restes de verdura,carbassonet
monopatí,deixalleria,Monopatí de ferro,"Skate, patinet"
xilòfon,deixalleria,,
xancletes,gris,,flip flops
`;
