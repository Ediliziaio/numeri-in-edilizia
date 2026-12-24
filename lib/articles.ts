export type Article = {
  slug: string;
  title: string; // breve, per <title> e card (≤ ~45 caratteri)
  h1?: string; // titolo lungo mostrato in pagina (fallback: title)
  description: string;
  excerpt: string;
  date: string; // ISO — pubblicazione
  updated?: string; // ISO — ultima revisione REALE del contenuto (freschezza per Google e LLM)
  readingTime: string;
  category: string;
  coverAlt?: string;
  coverCaption?: string;
  cover?: string; // copertina/OG (iniettata da convenzione /images/blog/<slug>.jpg)
};

const rawArticles: Article[] = [
  {
    "slug": "costo-imballaggi-cantiere-pallet-recuperi",
    "title": "Costo imballaggi e pallet in cantiere",
    "h1": "Quanto incidono imballaggi, recuperi e smaltimento sul costo dei materiali di cantiere?",
    "description": "Calcola il costo degli imballaggi edili: cauzioni pallet, recuperi, trasporto e gestione dei residui. Esempio verificabile, costo unitario e cassa.",
    "excerpt": "Una fornitura da 4.800 euro può costarne 5.210 nell’esempio. Distingui gli imballaggi addebitati, i recuperi confermati e le spese di gestione.",
    "date": "2026-12-24",
    "readingTime": "13 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/costo-imballaggi-cantiere-pallet-recuperi.jpg",
    "coverAlt": "Pallet in legno impilati accanto a rotoli di film e protezioni di cartone in un magazzino di materiali.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un magazzino o una consegna reali."
  },
  {
    "slug": "incassi-carta-commissioni-pos-accredito",
    "title": "Incassi POS: commissioni e accredito netto",
    "h1": "Incassi con carta: quanto resta dopo le commissioni del POS?",
    "description": "Calcola il netto incassato con carta in edilizia: commissioni POS, rimborsi, accrediti cumulativi, data bancaria e residuo cliente con esempi.",
    "excerpt": "2.500 euro di pagamenti, 28,10 di commissioni e altre detrazioni: ricostruisci l’accredito reale senza confondere il saldo del cliente con la banca.",
    "date": "2026-12-23",
    "readingTime": "13 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/incassi-carta-commissioni-pos-accredito.jpg",
    "coverAlt": "Terminale POS, registro cartaceo e campione di serramento su un banco di showroom.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta uno showroom o una transazione reali."
  },
  {
    "slug": "costo-interventi-garanzia-dopo-consegna",
    "title": "Costo interventi in garanzia dopo consegna",
    "h1": "Quanto costano gli interventi in garanzia dopo la consegna?",
    "description": "Calcola i costi di assistenza post consegna in edilizia: ricambi, ore, trasferte, recuperi e budget di capacità, con un esempio su quaranta lavori.",
    "excerpt": "Sei richieste dopo quaranta consegne valgono 1.920 euro nell’esempio. Misura il costo per consegna, le visite ripetute e la capacità necessaria.",
    "date": "2026-12-23",
    "readingTime": "13 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/costo-interventi-garanzia-dopo-consegna.jpg",
    "coverAlt": "Mano di un tecnico accanto a componenti di ricambio di un serramento su un davanzale.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un intervento di assistenza reale."
  },
  {
    "slug": "premio-annuale-fornitore-soglia-acquisti-edilizia",
    "title": "Premio annuale del fornitore in edilizia",
    "h1": "Premio di fine anno del fornitore: conviene raggiungere la soglia d'acquisto?",
    "description": "Calcola il premio annuale sugli acquisti edili: sconto retroattivo o a scaglioni, costo dell’ultimo ordine, fabbisogno di cassa e soglia.",
    "excerpt": "Lo stesso ordine da 5.000 euro può aumentare il premio di 2.070 euro oppure 70. Confronta la differenza, il costo incrementale e la liquidità.",
    "date": "2026-12-22",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/premio-annuale-fornitore-soglia-acquisti-edilizia.jpg",
    "coverAlt": "Calcolatrice, cartelle di acquisto e fogli su un tavolo di ufficio accanto a un campione di laterizio.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un'impresa o un accordo reale."
  },
  {
    "slug": "materiale-danneggiato-cantiere-costo-reso",
    "title": "Costo del materiale danneggiato in cantiere",
    "h1": "Materiale danneggiato in cantiere: quanto costa sostituirlo?",
    "description": "Calcola il costo del materiale danneggiato confrontando sostituzione e nuovo acquisto con accredito; separa margine, resi, documenti e cassa.",
    "excerpt": "Calcola quanto resta nella commessa dopo il reso: sostituzione senza addebito o nuovo acquisto con accredito, senza confondere recupero previsto e cassa.",
    "date": "2026-12-22",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/materiale-danneggiato-cantiere-costo-reso.jpg",
    "coverAlt": "Piastrelle danneggiate in una scatola aperta accanto a confezioni integre in un magazzino.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta una consegna reale."
  },
  {
    "slug": "punto-riordino-consumabili-cantiere",
    "title": "Punto di riordino dei consumabili in edilizia",
    "h1": "Consumabili di cantiere: come calcolare il punto di riordino",
    "description": "Calcola quando riordinare i consumabili condivisi fra cantieri: domanda nei giorni di consegna, scorta di sicurezza, impegni e costo delle urgenze.",
    "excerpt": "Distingui la soglia per riordinare dalla quantità da comprare. Un esempio mostra come considerare scorte, prelievi e arrivi senza contarli due volte.",
    "date": "2026-12-21",
    "readingTime": "11 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/punto-riordino-consumabili-cantiere.jpg",
    "coverAlt": "Contenitori da magazzino con rondelle metalliche su un ripiano.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un magazzino reale."
  },
  {
    "slug": "prezzo-minimo-uscita-piccolo-lavoro-edile",
    "title": "Prezzo minimo di uscita per un piccolo lavoro edile",
    "h1": "Piccolo lavoro edile: come calcolare il prezzo minimo di uscita",
    "description": "Calcola il prezzo minimo di un piccolo intervento edile partendo da ore, trasferta e materiali. Verifica quanto cambia se serve una seconda visita.",
    "excerpt": "Un esempio mostra come confrontare il prezzo minimo di una piccola uscita con quello necessario quando si aggiunge una seconda visita.",
    "date": "2026-12-21",
    "readingTime": "11 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/prezzo-minimo-uscita-piccolo-lavoro-edile.jpg",
    "coverAlt": "Cassetta degli attrezzi pronta accanto alla ruota di un furgone bianco.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "sconto-pagamento-anticipato-fornitore-edilizia",
    "date": "2026-12-20",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/sconto-pagamento-anticipato-fornitore-edilizia.jpg",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un fornitore o una commessa reale.",
    "h1": "Sconto per pagamento anticipato del fornitore: quando conviene in edilizia?",
    "title": "Sconto fornitore per pagamento anticipato",
    "description": "Calcola se conviene pagare prima un fornitore edile: sconto effettivo, giorni anticipati, costo finanziario e riserva di cassa, con esempio.",
    "excerpt": "Uno sconto sulla fattura non basta: confronta gli euro risparmiati con il costo dell’anticipo e verifica quanta cassa rimane alle prossime scadenze.",
    "coverAlt": "Una mano sposta una di due buste chiare su un piano scuro, accanto a un campione di calcestruzzo."
  },
  {
    "slug": "consegna-unica-frazionata-cantiere-costo",
    "title": "Costo della consegna unica o frazionata",
    "h1": "Consegna unica o frazionata in cantiere: come confrontare i costi",
    "description": "Confronta consegna unica e frazionata dei materiali in cantiere: costo dei viaggi, deposito, movimentazione, soglia di pareggio e date di pagamento.",
    "excerpt": "Un secondo viaggio può costare meno del deposito provvisorio. Confronta le spese che cambiano e separa il costo della commessa dalle uscite di cassa.",
    "date": "2026-12-20",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/consegna-unica-frazionata-cantiere-costo.jpg",
    "coverAlt": "Un pallet di confezioni accanto a uno spazio di deposito ancora libero, vicino all’accesso del cantiere.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "costo-materiale-gia-magazzino-cantiere",
    "title": "Costo del materiale già a magazzino",
    "h1": "Quanto costa usare in cantiere il materiale già a magazzino?",
    "description": "Valuta i materiali già pagati: confronta reintegro, ritiro alternativo e movimentazione. Esempio verificabile su diciotto confezioni.",
    "excerpt": "Usare la scorta già pagata non è sempre la scelta più economica: dipende da ciò a cui rinunci e da quanto costa sostituirla.",
    "date": "2026-12-19",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/costo-materiale-gia-magazzino-cantiere.jpg",
    "coverAlt": "Mani spostano una pila di piastrelle tra due scomparti separati da un divisorio arancione.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un magazzino reale."
  },
  {
    "slug": "costo-controllo-preventivo-rilavorazioni-cantiere",
    "title": "Costo del controllo preventivo in cantiere",
    "h1": "Controllo preventivo in cantiere: quando conviene per evitare rilavorazioni?",
    "description": "Confronta il costo della prova sul primo pezzo con le rilavorazioni evitabili. Soglia di convenienza ed esempio su venti bagni simili.",
    "excerpt": "Un controllo da 420 euro si ripaga se evita tre interventi da 195. Come stimare quante rilavorazioni puoi davvero fermare prima di ripetere il lotto.",
    "date": "2026-12-19",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/costo-controllo-preventivo-rilavorazioni-cantiere.jpg",
    "coverAlt": "Due campioni di battiscopa ceramico confrontati sul raccordo con uno stipite non finito.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "chiusura-settimanale-cassa-edilizia-residui",
    "title": "Chiusura settimanale della cassa in edilizia",
    "h1": "Chiusura settimanale della cassa in edilizia: aggiorna i residui senza doppioni",
    "description": "Riconcilia banca e previsioni, riporta solo i residui e trova il minimo di cassa tra due scadenze. Esempio verificabile per imprese edili.",
    "excerpt": "Il saldo finale può coincidere anche quando saltano incassi e pagamenti. Parti dalla banca e porta nello scadenziario soltanto il residuo.",
    "date": "2026-12-18",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/chiusura-settimanale-cassa-edilizia-residui.jpg",
    "coverAlt": "Una calcolatrice, un’agenda e una busta su un tavolo di lavoro con il cantiere sullo sfondo.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "soglia-subappalto-ore-liberate",
    "title": "Subappalto: soglia delle ore liberate",
    "h1": "Quanto puoi pagare un subappalto per liberare ore di squadra?",
    "description": "Confronta squadra interna e subappalto: costi che cambiano, ore riutilizzabili, soglia di convenienza ed esempio numerico per il cantiere.",
    "excerpt": "Affidare un lotto costa 1.400 euro in più, ma può salvare un altro intervento. Calcola la soglia prima di impegnare la squadra.",
    "date": "2026-12-18",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/soglia-subappalto-ore-liberate.jpg",
    "coverAlt": "Campioni di pareti a secco e due cartelle di lavoro su un banco di cantiere.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "acquisto-anticipato-materiali-secondo-cantiere",
    "title": "Acquisto anticipato di materiali edili",
    "h1": "Acquisto anticipato di materiali: quando conviene comprare per due cantieri?",
    "description": "Confronta due ordini con un acquisto anticipato: costo evitato, soglia in pezzi, materiale residuo e impatto sulle scadenze di cassa.",
    "excerpt": "Lo sconto sui materiali basta? Calcola quanti pezzi deve assorbire il secondo lavoro e quando puoi sostenere l’uscita di cassa.",
    "date": "2026-12-17",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/acquisto-anticipato-materiali-secondo-cantiere.jpg",
    "coverAlt": "Scatole di materiale in un magazzino edile e una mano che verifica la quantità su un foglio.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un magazzino reale."
  },
  {
    "slug": "noleggio-mezzo-fermo-tra-due-cantieri",
    "title": "Noleggio fermo tra due cantieri",
    "h1": "Noleggio fermo tra due cantieri: conviene tenere il mezzo o restituirlo?",
    "description": "Confronta il canone evitabile durante un fermo con ritiro e nuova consegna. Caso numerico per calcolare il costo reale per giorno produttivo.",
    "excerpt": "Quattro giorni di pausa: tieni il mezzo oppure paghi ritiro e nuova consegna? Ecco il calcolo per decidere e per leggere il consuntivo.",
    "date": "2026-12-17",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/noleggio-mezzo-fermo-tra-due-cantieri.jpg",
    "coverAlt": "Miniescavatore fermo vicino a un edificio in costruzione, con registro e calcolatrice in primo piano.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
  {
    "slug": "margine-ora-tecnico-commesse-agenda",
    "title": "Margine per ora del tecnico",
    "h1": "Margine per ora del tecnico: quali commesse accettare quando l’agenda è piena?",
    "description": "Confronta le commesse quando le ore del tecnico non bastano: contributo per ora, combinazioni fattibili e valore di un’ora aggiuntiva.",
    "excerpt": "Con dodici ore libere, la classifica per margine orario non basta: prova quali commesse entrano insieme e quantifica l’alternativa.",
    "date": "2026-12-16",
    "readingTime": "12 min",
    "category": "Controllo di gestione",
    "cover": "/images/blog/margine-ora-tecnico-commesse-agenda.jpg",
    "coverAlt": "Agenda settimanale, planimetria e misuratore sul tavolo di un ufficio di cantiere.",
    "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere reale."
  },
{
  "slug": "costo-rilavorazione-cantiere-rifacimento",
  "title": "Costo rilavorazione di cantiere",
  "h1": "Quanto costa rifare una lavorazione edile? Correggere subito o tornare",
  "description": "Calcola il costo aggiuntivo di una rilavorazione edile. Esempio: correggere con la squadra già in cantiere oppure organizzare un secondo accesso.",
  "excerpt": "Un esempio riproducibile per confrontare due correzioni equivalenti, senza confondere costo già sostenuto, rientro e attività da spostare.",
  "date": "2026-12-15",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/costo-rilavorazione-cantiere-rifacimento.jpg",
  "coverAlt": "Parete di un interno in ristrutturazione e attrezzi appoggiati vicino alla zona di lavoro.",
  "coverCaption": "Immagine illustrativa generata con IA: non documenta un cantiere o un intervento reale."
},
{
  "slug": "ritiro-materiali-consegna-fornitore-costo",
  "title": "Ritiro materiali o consegna: costi",
  "h1": "Ritiro dei materiali col furgone o consegna del fornitore: quale costa meno?",
  "description": "Confronta consegna del fornitore, ritiro col furgone e deviazione su un giro previsto. Calcola chilometri, ore e soglia di pareggio.",
  "excerpt": "Un viaggio dedicato costa quasi quanto la consegna; su un giro già previsto il ritiro cambia conto. Esempio verificabile, con tre alternative.",
  "date": "2026-12-15",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/ritiro-materiali-consegna-fornitore-costo.jpg",
  "coverAlt": "Furgone con colli da lavoro all’interno, fermo davanti a un deposito di materiali.",
  "coverCaption": "Immagine illustrativa generata con IA: non documenta un ritiro reale."
},
{
  "slug": "miniescavatore-noleggio-o-acquisto",
  "title": "Miniescavatore: noleggio o acquisto?",
  "h1": "Miniescavatore: quando il noleggio conviene più dell’acquisto?",
  "description": "Calcola quando conviene comprare un miniescavatore: costi fissi, impiego a giornata, valore residuo e confronto con la tariffa di noleggio.",
  "excerpt": "Quanti giorni di lavoro servono per giustificare l’acquisto? Una simulazione con tre livelli d’impiego e due prove sulle ipotesi.",
  "date": "2026-12-14",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/miniescavatore-noleggio-o-acquisto.png",
  "coverAlt": "Miniescavatore fermo nel piazzale di un’officina edile.",
  "coverCaption": "Immagine illustrativa generata con IA: non rappresenta una macchina in vendita."
},
{
  "slug": "fornitura-urgente-cantiere-costo-attesa",
  "title": "Fornitura urgente: costo o attesa?",
  "h1": "Fornitura urgente in cantiere: quando costa meno che aspettare?",
  "description": "Confronta il costo di una fornitura urgente con attesa e riprogrammazione del cantiere. Esempio verificabile, soglia e controllo sui costi doppi.",
  "excerpt": "Il prezzo rapido non basta: confronta attesa ferma, nuova sequenza e consegna parziale sullo stesso lavoro. Con euro e numeri ipotetici.",
  "date": "2026-12-14",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/fornitura-urgente-cantiere-costo-attesa.jpg",
  "coverAlt": "Cassette di ferramenta su un banco di cantiere, con un furgone sfocato sullo sfondo.",
  "coverCaption": "Immagine illustrativa generata con IA: non documenta una consegna reale."
},
{
  "slug": "giornate-squadra-pareggio-costi-fissi",
  "title": "Giornate di squadra: coprire i costi fissi",
  "h1": "Quante giornate di squadra servono per coprire i costi fissi?",
  "description": "Calcola il pareggio mensile di una squadra edile con più lavorazioni. Due piani da 20 giornate, soglia da 12.000 euro e prove di sensibilità.",
  "excerpt": "Venti giorni pieni non garantiscono il pareggio. Confronta posa e riprese, calcola il mix minimo e verifica cosa succede se due giornate slittano.",
  "date": "2026-12-13",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/giornate-squadra-pareggio-costi-fissi.jpg",
  "coverAlt": "Calcolatrice, matita e agenda cartacea accanto a caschi da lavoro in un ufficio di cantiere.",
  "coverCaption": "Immagine illustrativa generata con AI."
},
{
  "slug": "sal-ritardo-soglia-cassa-cantiere",
  "title": "SAL in ritardo: il limite di cassa",
  "h1": "Incasso del SAL in ritardo: quanti giorni regge la cassa del cantiere?",
  "description": "Sposta l’incasso del SAL e calcola il primo giorno sotto soglia: calendario, saldo minimo e prova con pagamento parziale in un caso da 18.000 euro.",
  "excerpt": "Lo stesso saldo a fine mese può nascondere giorni in rosso. Calcola l’ultima data utile per un SAL con tre ritardi e un pagamento parziale.",
  "date": "2026-12-13",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/sal-ritardo-soglia-cassa-cantiere.jpg",
  "coverAlt": "Mani con una matita e uno scadenziario sul tavolo di un ufficio di cantiere.",
  "coverCaption": "Immagine illustrativa generata con AI."
},
{
  "slug": "ripartire-costi-indiretti-due-cantieri",
  "title": "Costi indiretti: ripartirli fra cantieri",
  "h1": "Come ripartire i costi indiretti fra due cantieri",
  "description": "Ripartisci i costi indiretti fra due cantieri: ore di squadra, ricavi o due basi. Caso da 9.000 euro con formule e verifica sul margine.",
  "excerpt": "Le stesse spese possono cambiare la classifica di due lavori. Confronta tre criteri su 9.000 euro fra logistica e coordinamento tecnico.",
  "date": "2026-12-12",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/ripartire-costi-indiretti-due-cantieri.jpg",
  "coverAlt": "Due pile di schede su un banco con calcolatrice, metro e attrezzature da cantiere sullo sfondo.",
  "coverCaption": "Immagine illustrativa generata con AI."
},
{
  "slug": "costo-ore-vuote-impresa-edile",
  "title": "Costo delle ore vuote in edilizia",
  "h1": "Costo delle ore vuote in edilizia: quanta struttura resta scoperta",
  "description": "Calcola il costo delle ore vuote della tua impresa edile: 900 ore disponibili, 180 ore inutilizzate e 3.600 euro di struttura non assorbita nell’esempio.",
  "excerpt": "Misura la capacità inutilizzata senza gonfiare i costi dei cantieri. Formula ed esempio con costi fissi di 18.000 euro e 900 ore programmabili.",
  "date": "2026-12-12",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/costo-ore-vuote-impresa-edile.jpg",
  "coverAlt": "Guanti da lavoro e metro su un banco in un cantiere di ristrutturazione vuoto.",
  "coverCaption": "Immagine illustrativa generata con AI."
},
{
  "slug": "sconto-preventivo-edile-calcolo-margine",
  "title": "Sconto preventivo edile: calcolo del margine",
  "h1": "Sconto sul preventivo edile: quanto margine rimane davvero",
  "description": "Calcola come uno sconto cambia il margine del preventivo edile. Formule, sei scenari numerici e modello CSV per confrontare le offerte.",
  "excerpt": "Prima di accettare un ribasso, confronta prezzo, costi e contributo. Un metodo con esempi riproducibili e modello scaricabile.",
  "date": "2026-11-28",
  "readingTime": "12 min",
  "category": "Marginalità",
  "cover": "/images/blog/sconto-preventivo-edile-calcolo-margine.jpg",
  "coverAlt": "Fogli di preventivo, calcolatrice e campioni di materiali su un tavolo di lavoro.",
  "coverCaption": "Immagine illustrativa originale generata con AI."
},
{
  "slug": "ordini-ddt-fatture-commessa-riconciliazione",
  "title": "Ordini, DDT e fatture: controllo di commessa",
  "h1": "Ordini, DDT e fatture di commessa: riconciliazione e registro anomalie",
  "description": "Collega ordini, DDT e fatture per commessa: quantità, consegne parziali e differenze. Metodo pratico con esempio e registro CSV scaricabile.",
  "excerpt": "Un controllo per righe confrontabili: documenti, quantità, consegne e domande aperte. Con esempio illustrativo e registro scaricabile.",
  "date": "2026-11-17",
  "readingTime": "13 min",
  "category": "Controllo di gestione",
  "cover": "/images/blog/ordini-ddt-fatture-commessa-riconciliazione.jpg",
  "coverAlt": "Tre fogli astratti collegati da fermagli accanto a campioni di laterizio.",
  "coverCaption": "Immagine illustrativa originale generata con AI; non rappresenta documenti o forniture reali."
},
{
  "slug": "scostamento-ore-manodopera-commessa",
  "cover": "/images/blog/scostamento-ore-manodopera-commessa-editoriale.jpg",
  "coverAlt": "Cronometro, strumento di misura e campione di materiale su una planimetria.",
  "coverCaption": "Immagine illustrativa generata con AI.",
  "title": "Scostamento ore manodopera: calcolo ed esempio",
  "h1": "Scostamento delle ore di manodopera: confronto per quantità completata",
  "description": "Confronta ore e quantità della commessa: base equivalente, scarto e limiti. Con esempio, calcolatore e scheda di raccolta scaricabile.",
  "excerpt": "Confronta ore e quantità della commessa: base equivalente, scarto e limiti. Con esempio, calcolatore e scheda di raccolta scaricabile.",
  "date": "2026-11-16",
  "readingTime": "11 min",
  "category": "Controllo di gestione"
},
{
  "slug": "confrontare-commesse-edili-perimetro-numeri",
  "cover": "/images/blog/confrontare-commesse-edili-perimetro-numeri-editoriale.jpg",
  "coverAlt": "Due modelli architettonici su basi uguali affiancati a cartelle di progetto.",
  "coverCaption": "Immagine illustrativa generata con AI.",
  "title": "Confrontare commesse edili: perimetro e numeri",
  "h1": "Confrontare due commesse edili: perimetro, margini e dati omogenei",
  "description": "Confronta due commesse edili con dati omogenei: perimetro, stato, formula del margine e fonti. Esempio numerico e scheda scaricabile.",
  "excerpt": "Confronta due commesse edili con dati omogenei: perimetro, stato, formula del margine e fonti. Esempio numerico e scheda scaricabile.",
  "date": "2026-11-16",
  "readingTime": "11 min",
  "category": "Controllo di gestione"
},
{
  "slug": "budget-marketing-impresa-edile-2027",
  "title": "Budget marketing edile 2027: costi e margine",
  "h1": "Budget marketing 2027 per imprese edili: dal contatto al margine",
  "description": "Costruisci il budget marketing 2027 della tua impresa edile: costo di acquisizione, margine, cassa e scenari con un esempio numerico illustrativo.",
  "excerpt": "Dalla richiesta al lavoro acquisito: un metodo per collegare spesa commerciale, contributo della commessa e capacità dell’impresa.",
  "date": "2026-11-16",
  "readingTime": "12 min",
  "category": "Controllo di gestione"
},
{
  "slug": "registro-scostamenti-commessa-edile",
  "title": "Scostamenti di commessa: registro ed esempio",
  "h1": "Registro degli scostamenti di commessa: capire perché il costo cambia",
  "description": "Organizza gli scostamenti di una commessa edile per quantità, prezzi e tempi. Un registro pratico per distinguere cause, stime e decisioni.",
  "excerpt": "Organizza gli scostamenti di una commessa edile per quantità, prezzi e tempi. Un registro pratico per distinguere cause, stime e decisioni.",
  "date": "2026-11-07",
  "readingTime": "12 min",
  "category": "Controllo di gestione",
  "updated": "2026-11-08"
},
{
  "slug": "costo-a-finire-commessa-edile",
  "updated": "2026-11-17",
  "title": "Costo a finire commessa: calcolo ed esempio",
  "h1": "Costo a finire di una commessa edile: come stimare il margine prima della chiusura",
  "description": "Costo a finire della commessa edile: dati, impegni e stima del lavoro residuo, con esempio numerico e controlli per evitare doppi conteggi.",
  "excerpt": "Costo a finire della commessa edile: dati, impegni e stima del lavoro residuo, con esempio numerico e controlli per evitare doppi conteggi.",
  "date": "2026-11-07",
  "readingTime": "12 min",
  "category": "Controllo di gestione"
},
  {
    slug: "margine-impresa-edile",
    title: "Impresa edile: fatturi ma non guadagni",
    h1: "Perché la tua impresa edile fattura tanto ma guadagna poco",
    description:
      "Le 5 ragioni per cui il margine sparisce in cantiere e come recuperarlo con il controllo di gestione. Guida pratica per l'imprenditore edile.",
    excerpt:
      "Fatturato record e conto in banca fermo: non è un paradosso, è un problema di margine. Ecco dove si nasconde e come riprendertelo.",
    date: "2026-07-12",
    readingTime: "12 min",
    category: "Marginalità",
  },
  {
    slug: "controllo-di-gestione-edilizia",
    title: "Controllo di gestione edilizia: guida",
    h1: "Controllo di gestione in edilizia: la guida per iniziare",
    description:
      "Cos'è il controllo di gestione per un'impresa edile, quali indicatori servono davvero e come partire senza software complicati.",
    excerpt:
      "Non serve un gestionale da ingegnere. Servono pochi numeri, letti nel modo giusto. Ecco da dove partire, passo per passo.",
    date: "2026-07-10",
    updated: "2026-10-24",
    readingTime: "14 min",
    category: "Controllo di gestione",
  },
  {
    slug: "preventivo-edile-come-farlo",
    title: "Preventivo edile: come farlo bene",
    h1: "Preventivo edile: come farlo bene (e difendere il margine)",
    description:
      "Guida completa al preventivo edile: costi diretti, costi di struttura, margine obiettivo, errori da evitare e gestione di ribassi e varianti.",
    excerpt:
      "Il preventivo è il momento in cui decidi se guadagnerai. Ecco come costruirlo sui costi reali invece che a sensazione, passo per passo.",
    date: "2026-07-15",
    readingTime: "15 min",
    category: "Preventivi",
  },
  {
    slug: "costi-di-cantiere-guida",
    title: "Costi di cantiere: la guida completa",
    h1: "Costi di cantiere: la guida completa per l'imprenditore edile",
    description:
      "Tutti i costi di un cantiere edile: diretti, indiretti e di struttura. Come classificarli, imputarli alle commesse e tenerli sotto controllo.",
    excerpt:
      "Materiali, manodopera, mezzi, subappalti, struttura: se non sai dove finiscono i costi, non sai quanto guadagni. La mappa completa.",
    date: "2026-07-15",
    updated: "2026-11-18",
    readingTime: "5 min",
    category: "Controllo di gestione",
  },
  {
    slug: "varianti-in-corso-d-opera",
    title: "Varianti in corso d'opera: la guida",
    h1: "Varianti in corso d'opera: come tracciarle e farsele pagare",
    description:
      "Le varianti in corso d'opera sono il buco di margine più comune in edilizia. Come riconoscerle, documentarle e fatturarle al committente.",
    excerpt:
      "Ogni lavoro extra non fatturato è margine regalato. Il processo semplice per trasformare le varianti da costo nascosto a ricavo.",
    date: "2026-07-16",
    readingTime: "13 min",
    category: "Marginalità",
  },
  {
    slug: "sal-stato-avanzamento-lavori",
    title: "SAL: cosa sono e come gestirli",
    h1: "SAL (Stato Avanzamento Lavori): cosa sono e come gestirli",
    description:
      "Guida completa ai SAL in edilizia: cosa sono, come si redigono, come collegarli al margine di commessa e agli incassi. Con errori da evitare.",
    excerpt:
      "Il SAL non è solo un documento per farsi pagare: è lo strumento con cui leggi il margine della commessa mentre è ancora aperta.",
    date: "2026-07-16",
    readingTime: "14 min",
    category: "Cantiere",
  },
  {
    slug: "budget-impresa-edile",
    title: "Budget impresa edile: come costruirlo",
    h1: "Budget di un'impresa edile: come costruirlo (senza commercialista)",
    description:
      "Come fare il budget annuale di un'impresa edile: ricavi, costi di struttura, margine obiettivo e compenso dell'imprenditore. Con esempi.",
    excerpt:
      "Il budget non è un esercizio da ragionieri: è decidere prima quanto vuoi guadagnare e cosa deve succedere perché accada. Ecco come si fa.",
    date: "2026-07-16",
    readingTime: "15 min",
    category: "Controllo di gestione",
  },
  {
    slug: "quanto-guadagna-impresa-edile",
    title: "Quanto guadagna un’impresa edile? Calcolo ed esempi",
    h1: "Quanto guadagna un’impresa edile: margine, utile e compenso",
    description: "Distingui margine, utile e compenso del titolare. Formule, esempi illustrativi, calcolatori e scheda CSV per leggere il risultato dell’impresa.",
    excerpt: "Ricostruisci il risultato con un perimetro chiaro: costi della commessa, struttura, compenso e incassi. Con esempi, strumenti e scheda scaricabile.",
    date: "2026-07-16",
    updated: "2026-11-16",
    readingTime: "11 min",
    category: "Marginalità",
  },
  {
    slug: "software-per-imprese-edili",
    title: "Software per imprese edili: la guida",
    h1: "Software per imprese edili: come scegliere il gestionale giusto",
    description:
      "Guida alla scelta del software gestionale per imprese edili: funzioni essenziali, errori da evitare e differenza col controllo di gestione.",
    excerpt:
      "Il software giusto non è quello con più funzioni: è quello che ti fa vedere il margine di ogni commessa. Cosa guardare prima di scegliere.",
    date: "2026-07-16",
    readingTime: "12 min",
    category: "Controllo di gestione",
  },
  {
    slug: "liquidita-impresa-edile",
    title: "Liquidità impresa edile: la guida",
    h1: "Liquidità nell'impresa edile: perché fatturi ma non hai cassa",
    description:
      "Perché un'impresa edile può essere in utile e senza soldi in banca: ciclo di cassa, anticipi, ritardi di incasso e come governare la liquidità.",
    excerpt:
      "Utile sul bilancio e conto in rosso: in edilizia succede spesso. Il problema non è quanto guadagni, ma quando i soldi entrano ed escono.",
    date: "2026-07-16",
    readingTime: "13 min",
    category: "Marginalità",
  },
  {
    slug: "costo-orario-manodopera-edile",
    title: "Costo orario manodopera edile: calcolo",
    h1: "Costo orario della manodopera edile: come calcolarlo davvero",
    description:
      "Quanto costa davvero un'ora di operaio edile? Costo aziendale, ore produttive, trasferte e tempi morti: la formula completa con esempi.",
    excerpt:
      "La paga oraria non è il costo orario. Tra oneri, ore non produttive e trasferte, un operaio costa molto più di quanto pensi. I conti giusti.",
    date: "2026-07-16",
    readingTime: "14 min",
    category: "Cantiere",
  },
  {
    slug: "gestione-commessa-edile",
    title: "Gestione commessa edile: la guida",
    h1: "Gestione della commessa edile: la guida completa",
    description:
      "Come gestire una commessa edile dal preventivo al consuntivo: costi, ricavi, SAL, margine e il modo per tenere ogni cantiere sotto controllo.",
    excerpt:
      "Una commessa non si «segue a memoria». Ecco come governare costi, ricavi e margine di ogni cantiere, dall'inizio alla chiusura.",
    date: "2026-07-19",
    updated: "2026-09-02",
    readingTime: "15 min",
    category: "Controllo di gestione",
  },
  {
    slug: "kpi-impresa-edile",
    title: "KPI impresa edile: indicatori chiave",
    h1: "I KPI dell'impresa edile: gli indicatori che contano davvero",
    description:
      "Quali KPI deve monitorare un'impresa edile: margine di commessa, produttività, cassa e scostamenti. Pochi indicatori giusti, letti ogni settimana.",
    excerpt:
      "Non servono cento numeri: ne servono pochi, quelli giusti. Ecco i KPI che dicono davvero come sta la tua impresa edile.",
    date: "2026-07-19",
    readingTime: "14 min",
    category: "Controllo di gestione",
  },
  {
    slug: "aumentare-redditivita-impresa-edile",
    title: "Aumentare la redditività impresa edile",
    h1: "Come aumentare la redditività della tua impresa edile",
    description:
      "Sette leve concrete per aumentare margine e utile di un'impresa edile senza aumentare il fatturato: preventivi, varianti, costi e produttività.",
    excerpt:
      "Più fatturato non significa più utile. Ecco le leve che alzano davvero la redditività, a parità di cantieri.",
    date: "2026-07-19",
    readingTime: "14 min",
    category: "Marginalità",
  },
  {
    slug: "margine-di-contribuzione-edilizia",
    title: "Margine di contribuzione in edilizia",
    h1: "Margine di contribuzione e margine di commessa in edilizia",
    description:
      "Cos'è il margine di contribuzione per un'impresa edile, come si calcola per commessa e perché è il numero che decide se un cantiere conviene.",
    excerpt:
      "È il numero che ti dice quanto ogni cantiere contribuisce a coprire i costi fissi e a fare utile. Come si calcola e come si usa.",
    date: "2026-07-19",
    readingTime: "13 min",
    category: "Marginalità",
  },
  {
    slug: "gestione-subappalti-edilizia",
    title: "Gestione subappalti in edilizia",
    h1: "Gestione dei subappalti in edilizia: costi, margini e controllo",
    description:
      "Come gestire i subappalti in edilizia senza perdere margine: selezione, contratti, SAL e controllo. I subappalti valgono il 30-50% del cantiere.",
    excerpt:
      "I subappalti sono spesso metà del costo di un cantiere. Se non li governi, il margine se ne va lì. Ecco come tenerli sotto controllo.",
    date: "2026-07-19",
    readingTime: "14 min",
    category: "Cantiere",
  },
  {
    slug: "durc-di-congruita-manodopera",
    title: "DURC di congruità: cos'è, come funziona",
    h1: "DURC di congruità della manodopera: cos'è e come gestirlo",
    description:
      "Cos'è il DURC di congruità, quando serve, come si calcola l'incidenza della manodopera e come evitare il blocco del SAL e dei pagamenti.",
    excerpt:
      "Manodopera sotto la soglia di congruità e il SAL si blocca. Cos'è il DURC di congruità e come arrivarci senza sorprese.",
    date: "2026-07-19",
    readingTime: "13 min",
    category: "Cantiere",
  },
  {
    slug: "costi-di-struttura-impresa-edile",
    title: "Costi di struttura impresa edile",
    h1: "Costi di struttura e spese generali dell'impresa edile",
    description:
      "Quali sono i costi di struttura di un'impresa edile, quanto incidono e come ribaltarli sulle commesse per non lavorare in «pareggio apparente».",
    excerpt:
      "Sede, amministrazione, mezzi, il tuo stipendio: costi che ci sono comunque. Se non li carichi sui preventivi, regali margine su ogni cantiere.",
    date: "2026-07-19",
    readingTime: "13 min",
    category: "Controllo di gestione",
  },
  {
    slug: "controllo-gestione-o-commercialista",
    title: "Controllo di gestione o commercialista?",
    h1: "Controllo di gestione o commercialista: chi fa cosa",
    description:
      "Commercialista e controllo di gestione non sono alternativi: uno certifica il passato, l'altro governa il margine mentre il cantiere è ancora aperto.",
    excerpt:
      "«Ho già il commercialista, mi serve davvero altro?» Sì, ma non al posto suo: fanno due lavori diversi. Ecco chi fa cosa, e quando.",
    date: "2026-07-20",
    readingTime: "13 min",
    category: "Controllo di gestione",
  },
  {
    slug: "margine-medio-impresa-edile",
    title: "Margine medio di un'impresa edile",
    h1: "Qual è il margine medio di un'impresa edile in Italia",
    description:
      "Margini di riferimento per le imprese edili italiane: margine di commessa, margine netto e utile. I numeri tipici e come capire dove sei tu.",
    excerpt:
      "Margine di commessa, margine netto, utile: tre numeri diversi che vengono sempre confusi. Ecco i valori di riferimento e dove ti collochi.",
    date: "2026-07-20",
    readingTime: "14 min",
    category: "Marginalità",
  },
  {
    slug: "quanto-costa-controllo-di-gestione",
    title: "Quanto costa il controllo di gestione",
    h1: "Quanto costa il controllo di gestione per un'impresa edile",
    description:
      "Le voci che compongono il costo del controllo di gestione in edilizia, come valutarne il ritorno e quanto costa, ogni anno, non farlo.",
    excerpt:
      "La domanda giusta non è «quanto costa», ma «quanto mi costa non averlo». Le voci di spesa reali e come si valuta il ritorno.",
    date: "2026-07-21",
    readingTime: "13 min",
    category: "Controllo di gestione",
  },
  {
    slug: "quanto-marginare-ristrutturazione",
    title: "Margine ristrutturazione: formula ed esempio",
    h1: "Come calcolare il margine di una ristrutturazione",
    description:
      "Calcola il margine di una ristrutturazione: ricavi, costi diretti e struttura. Esempio illustrativo, differenza dal ricarico e verifica del preventivo.",
    excerpt:
      "Dichiara i costi inclusi e il denominatore: un esempio per distinguere obiettivo, risultato prima della struttura e margine del lavoro.",
    date: "2026-08-08",
    updated: "2026-11-18",
    readingTime: "5 min",
    category: "Marginalità",
  },
  {
    slug: "excel-o-gestionale-edilizia",
    title: "Excel o gestionale per imprese edili",
    h1: "Excel o gestionale: quando il foglio di calcolo smette di bastare",
    description:
      "Excel o gestionale per l’impresa edile: persone, documenti, controlli e costo del flusso. Criteri per valutare il passaggio senza soglie universali.",
    excerpt:
      "Confronta il flusso da mantenere, i controlli e il costo complessivo: il numero dei cantieri, da solo, non decide quale strumento usare.",
    date: "2026-08-08",
    updated: "2026-11-18",
    readingTime: "5 min",
    category: "Controllo di gestione",
  },
];

/* Articoli la cui copertina non è ancora stata prodotta: niente <Image> rotta,
   la card in /risorse mostra il placeholder col titolo. Rimuovi lo slug da qui
   appena il file /images/blog/<slug>.jpg esiste. */
const SENZA_COVER = new Set<string>([
  "quanto-marginare-ristrutturazione",
  "excel-o-gestionale-edilizia",
]);

export const articles: Article[] = rawArticles.map((a) => ({
  ...a,
  cover: a.cover ?? (SENZA_COVER.has(a.slug) ? undefined : `/images/blog/${a.slug}.jpg`),
}));

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
