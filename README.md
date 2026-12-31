# Cervesina – Viaggio nel tempo

Esplorazione interattiva a 360° di Piazza Vittorio Emanuele II, Cervesina (PV), attraverso 19 ambientazioni dal 1900 al 10.000 a.C.

## Avvio locale

Il sito è statico, senza dipendenze né compilazione. Avvia un server HTTP nella cartella della repository, ad esempio `python -m http.server 8000`, poi apri `http://localhost:8000`.

## Contenuti

- `index.html`: visualizzatore panoramico, navigazione temporale e schede con le fonti.
- `panorami/`: immagini equirettangolari delle 19 epoche.
- [San Gaudenzio](san-gaudenzio.html) è la seconda tappa dell’atlante, con cronologia bilingue, mappa schematica e fonti. I riferimenti estesi sono nel [dossier di ricerca](ricerca-san-gaudenzio.md).

<details>
<summary>Illustrazione del castello e prompt</summary>

La [veduta del castello](assets/castello-san-gaudenzio.webp) è un’interpretazione creata con lo strumento ImageGen integrato. La scheda [Lombardia Beni Culturali](https://www.lombardiabeniculturali.it/architetture/schede/1A050-00147/) serve da riferimento descrittivo.

> Create a single landscape 3:2 original editorial illustration for a historical atlas of Cervesina, Italy, inspired by a nineteenth-century scientific copperplate and field journal. The sole subject is the real Castello di San Gaudenzio near Cervesina in the flat Oltrepò Pavese, shown from ground level just slightly oblique: compact low rectangular Lombard brick manor, two squat projecting square corner towers visible with shallow hipped tiled roofs, a long connecting range with a tiled sloping roof and sparse pointed Gothic windows, small lower rural annex barely visible, no exaggerated medieval turrets, no mountains, no moat filled with water. Much of the brick texture expressed through delicate cross-hatching and stipple. Old broadleaf trees frame the outer edges, a few wild grasses and a soft gravel approach give sense of scale, airy pale sky with sparse engraved cloud lines. Detailed crisp dark forest-green ink #263D30, warm pale parchment #E8E2D2 as the only other hue, tone through hatching. Architectural scale plausible, not fantasy. Composition like a plate in an explorer's notebook with a generous unprinted breathing margin, castle horizontally central, fills most of frame. No borders, no letters, no text, no numbers, no labels, no watermark. This is a new illustrative interpretation, not a document.

</details>

Le immagini sono ricostruzioni artistiche generate: non sono fotografie storiche né rilievi metrici. Le scene anteriori al 1157 rappresentano ipotesi ambientali, non insediamenti accertati. Le fonti documentali e le ipotesi sono distinte nelle schede del sito.

## Confrontare due epoche

Seleziona **Fiume** e cambia anno per seguire la via verso la Staffora. **Centro** riporta alla piazza e ripristina lo zoom. Dopo aver trascinato la vista, il cambio di data conserva direzione, inclinazione e ingrandimento. Puoi usare la rotella, due dita o i pulsanti − e +. Con il panorama attivo, le frecce spostano lo sguardo e il tasto Home torna al centro.

## Riferimenti visivi

- I 44 fotogrammi della piazza attuale hanno guidato la disposizione dei fabbricati e l’orientamento della strada verso la Staffora. Le immagini originali restano fuori dal sito. Nelle scene più antiche la continuità del punto di vista facilita il confronto e la forma dell’insediamento è ipotetica.
- La [figura 16 della relazione comunale](https://www.unionemicropolis.pv.it/s3/20242/allegati/edilizia-e-territorio/cervesina/vas/ddp-relazione.pdf#page=60) e i fotogrammi mostrano Sant’Ambrogio oggi. Dal 1610 le vedute condividono un dettaglio della chiesa con campanile a sinistra, corpo in mattoni, timpano, finestra trilobata, lesene e tre portali. La datazione di questi elementi, il dipinto e le finiture sono interpretazioni.
- La [scheda della parrocchia](https://www.lombardiabeniculturali.it/istituzioni/schede/9100047/) documenta la chiesa nel 1523 e l’istituzione della parrocchia nel 1581. La [storia locale](https://www.unionemicropolis.pv.it/it/page/storia-di-cervesina) colloca il completamento dei lavori nel primo decennio del Seicento e distingue la Staffora dal Po.
- Il [fascicolo sul ponte della Staffora](https://www.lombardiabeniculturali.it/archivi/unita/MIUD015173/) risale al 1861–1862. La vista del ponte nel 1859 è un’ipotesi. La posizione di case, guado e rive serve al confronto tra le immagini.

La storia locale ricorda i vigneti di San Gaudenzio, le scuole e il calmiere del pane. Questi riferimenti hanno ispirato le scene di vita contadina. I personaggi, i colori degli intonaci, le attività sulla soglia di casa e l’ubicazione delle botteghe sono scelte narrative. Un banco di ortaggi in piazza non prova l’esistenza di un mercato periodico.

## Proiezione

Il pulsante **Stabile**, accanto allo zoom, è attivo all’apertura. La proiezione cilindrica mantiene costanti le dimensioni degli oggetti durante la rotazione orizzontale. Inclinando molto la vista verso il cielo o il terreno si passa gradualmente alla prospettiva rettilineare. Disattiva **Stabile** per provare la prospettiva rettilineare a ogni inclinazione. Il cambio conserva la direzione e lo zoom, anche durante la rotazione automatica.

I JPEG hanno rapporto 2∶1. Il centro della veduta si trova al 75% della larghezza. Dal 1157 l’asse della strada verso la Staffora cade circa al 22% della larghezza, leggermente fuori asse rispetto alla chiesa. Nelle scene precedenti il riferimento all’acqua è al 25%. Le undici vedute dal 1157 al 1900 combinano due viste panoramiche di circa 1916 × 820 pixel con dettagli e completamenti generati separatamente. Il formato di esportazione è 4096 × 2048 pixel per queste scene e 3072 × 1536 per le precedenti. La risoluzione di esportazione supera quella delle singole immagini di partenza.
