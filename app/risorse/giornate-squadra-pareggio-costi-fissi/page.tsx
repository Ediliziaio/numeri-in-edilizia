import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import { getArticle } from "@/lib/articles";
import { site } from "@/lib/site";

const slug = "giornate-squadra-pareggio-costi-fissi";
const article = getArticle(slug)!;
const pathname = `/risorse/${slug}`;
const url = `${site.domain}${pathname}`;
const cover = article.cover!;
const byline = site.author;
const body = "<p><strong>Risposta breve.</strong> Per capire se le giornate di squadra già programmate coprono i costi fissi del mese, moltiplica le giornate di ciascuna lavorazione per il suo contributo medio giornaliero e somma i risultati. Confronta la somma con i costi che rimangono nel perimetro anche se lavori di meno. Nel caso ipotetico di questa guida, due calendari di venti giornate portano rispettivamente 13.800 e 11.400 euro di contributo. Con una struttura mensile da 12.000 euro, uno lascia 1.800 euro e l’altro ne scopre 600. Contare le giornate, da solo, non basta.</p>\n<h2>Quando avere l’agenda piena non risponde alla domanda</h2>\n<p>Immagina che due responsabili mostrino un calendario senza vuoti. Nel primo ci sono soprattutto interventi di posa programmati sullo stesso complesso; nel secondo prevalgono riprese brevi in indirizzi diversi. Il responsabile della produzione vede venti giorni impegnati in entrambi i casi. Chi controlla i numeri dovrebbe chiedere quanto resta dopo i costi che cambiano al cambiare della lavorazione. Con lo stesso personale, la stessa durata del mese e la stessa occupazione, il secondo calendario può richiedere più trasferimenti, servizi a chiamata e consumabili per unità di lavoro, oppure generare meno ricavi per giornata.</p>\n<p>L’obiettivo è progettare il portafoglio di lavori di un mese, non attribuire le spese generali a singoli cantieri. La <a href=\"/risorse/ripartire-costi-indiretti-due-cantieri\">guida sulla ripartizione delle spese indirette</a> risponde a quella seconda domanda. Qui teniamo il costo fisso da una parte e chiediamo quale contributo porta ciascun giorno dall’altra. Neppure stiamo stimando la data dell’incasso: un mese sopra pareggio può consumare liquidità se le date dei pagamenti non coincidono con quelle dei ricavi attesi. Sono controlli complementari e conviene tenerli in prospetti separati.</p>\n<p>La <a href=\"https://www.sba.gov/counseling/plan-your-business/\">scheda sul punto di pareggio della U.S. Small Business Administration</a> espone la formula per un prodotto o servizio e distingue costi fissi, prezzo e costo variabile per unità. Qui l’unità è una giornata di una squadra definita, non una fattura, e le lavorazioni hanno contributi diversi. Il metodo ricava il totale sommando i contributi effettivi del mix. La fonte spiega la logica generale; non determina prezzi, costi, soglie o regole contabili per un’impresa italiana.</p>\n<h2>Definisci prima la squadra, il mese e il lavoro misurabile</h2>\n<p>Usa un’unica unità: nel caso seguente, una squadra di due persone per la giornata di lavoro prevista. Una squadra di quattro persone non produce automaticamente una giornata confrontabile. Se i rapportini usano ore individuali, raggruppale per squadra e applica una stessa durata convenzionale, dichiarando eventuali giornate con formazione diversa. Non mescolare un totale da quaranta ore persona con uno da quaranta ore squadra. Due mezze giornate sullo stesso giorno possono formare una giornata equivalente solo se includi l’effetto reale di spostamento e riallestimento.</p>\n<p>Congela il mese di previsione e il monte giorni utilizzabile dopo ferie, formazione, manutenzione o chiusure previste. Non sottrarre due volte la stessa ora. Se uno spostamento breve è già nel rendimento stimato di una giornata di riprese, non scorporarlo nuovamente dai giorni disponibili. Se il viaggio rende una giornata inutilizzabile per intero, invece, registra esplicitamente che quella capacità non è vendibile. Il foglio nasce per confrontare ciò che è realisticamente eseguibile, non per lottare contro un calendario che contiene giorni immaginari.</p>\n<p>Per i ricavi usa, a parità di perimetro, il valore di lavoro che prevedi venga eseguito nel periodo. Su un contratto a corpo, per una prova interna puoi stimarlo con quantità misurabili e valorizzazioni coerenti con il contratto. Non usare l’intero importo del preventivo su ogni settimana, né trattare un anticipo come nuova produzione. Se la parte eseguita non si riesce a misurare con sufficiente affidabilità, dichiara quella riga provvisoria e fai una prova con una stima prudente. Il prospetto non sostituisce le valutazioni contabili sulla maturazione dei ricavi.</p>\n<h2>Distingui costi variabili, fissi e costi che scattano a gradino</h2>\n<p>Il contributo giornaliero è il valore del lavoro meno le spese che cambiano se aggiungi o sostituisci quella giornata, nell’intervallo di capacità considerato. Possono rientrare materiali e consumabili, somministrazione legata alla singola lavorazione, un noleggio fatturato a effettivo utilizzo e consegne dedicate. Usa gli importi in modo coerente; nel caso illustrativo i valori sono al netto dell’IVA e non fanno ipotesi su imposte o contributi. Un costo direttamente attribuibile a un cantiere non è necessariamente variabile in quel mese: le due classificazioni hanno scopi diversi.</p>\n<p>Nel caso ipotetico, la squadra è a organico stabile e il costo del personale che resta impegnato anche con meno lavoro è compreso nei 12.000 euro di struttura. Non va sottratto una seconda volta a ogni giornata. Se una parte degli straordinari dipende davvero dal lavoro aggiuntivo, quella parte può essere trattata separatamente come variabile. Analogamente un furgone con canone stabile e carburante a consumo ha due componenti. Una breve nota accanto a ogni voce è spesso più utile di un’etichetta contabile che nessuno sa interpretare.</p>\n<p>Ci sono infine spese che non aumentano a ogni giorno, ma cambiano quando superi un limite. Se una terza commessa contemporanea richiede un ulteriore mezzo o un presidio tecnico, inserisci l’intero incremento nello scenario in cui scatta, dal periodo in cui si verifica. Non spalmarlo nel caso base e non fingere che la stessa struttura possa servire un numero infinito di lavori. Il <a href=\"/risorse/costi-di-struttura-impresa-edile\">quadro dei costi di struttura</a> aiuta a costruire l’inventario; qui conta quale parte resta invariata nei due piani messi a confronto.</p>\n<h2>Caso illustrativo: posa a lotti e riprese disperse</h2>\n<p>L’impresa fittizia ha venti giornate effettivamente programmabili e 12.000 euro di costi fissi del mese, incluso il personale stabile nel perimetro del caso. Le pose a lotti portano 1.550 euro di valore di lavoro per giornata e richiedono 800 euro di costi variabili: contributo 750 euro. Le riprese disperse portano 1.000 euro di valore e richiedono 450 euro di costi variabili: contributo 550 euro. Sono valori costruiti per mostrare il calcolo, non tariffe consigliate, quotazioni di mercato o dati osservati. La squadra, il mese e il criterio di misurazione rimangono identici.</p>\n<div class=\"my-6 overflow-x-auto\" role=\"region\" aria-label=\"Confronto fra i calendari di squadra\" tabindex=\"0\"><table class=\"w-full min-w-[35rem] text-left text-sm [&_td]:p-2 [&_th]:p-2 [&_tr]:border-b\"><thead><tr><th scope=\"col\">Piano</th><th scope=\"col\">Giornate di posa</th><th scope=\"col\">Giornate di riprese</th><th scope=\"col\">Contributo totale</th><th scope=\"col\">Dopo i costi fissi</th></tr></thead><tbody><tr><th scope=\"row\">A</th><td>14</td><td>6</td><td>13.800 €</td><td>+1.800 €</td></tr><tr><th scope=\"row\">B</th><td>2</td><td>18</td><td>11.400 €</td><td>−600 €</td></tr><tr><th scope=\"row\">Soglia intera</th><td>5</td><td>15</td><td>12.000 €</td><td>0 €</td></tr></tbody></table></div>\n<p>Nel piano A il contributo è dato da quattordici per 750, cioè 10.500 euro, più sei per 550, cioè 3.300. Nel piano B il totale è 1.500 più 9.900. La differenza fra i piani è 2.400 euro: dodici giornate cambiano lavorazione e ogni sostituzione vale 200 euro. La verifica indipendente torna senza ripartire i 12.000 di costi di struttura. Questo risultato riguarda il perimetro previsto e non dimostra l’utile netto o il saldo di banca dell’impresa.</p>\n<p>Da una base di venti giornate di riprese arrivano 11.000 euro. Per coprire i 1.000 mancanti bastano cinque sostituzioni con pose a lotti, dato che ogni sostituzione aggiunge 200 euro. Con quattro giornate di posa e sedici di riprese arrivi a 11.800, non a 12.000. Con cinque sei esattamente sul limite, senza margine per una differenza di prezzo, ore o consumi. Questa formulazione trasforma una richiesta generica, «serve più lavoro», in una domanda operativa: quali delle giornate ancora non assegnate sono sostituibili, a quali condizioni e con quale evidenza?</p>\n<p>La formula a una sola lavorazione aiuta a verificare gli estremi: con solo pose servono sedici giorni interi, perché 12.000 diviso 750 fa sedici. Con sole riprese ne servono ventidue, arrotondando 12.000 diviso 550 verso l’alto. Ventidue supera la capacità del caso, quindi la soluzione non è riempire meglio lo stesso mese. Cambiare il contributo medio o il perimetro dei costi darebbe risultati diversi, ma quelle modifiche vanno simulate con numeri nuovi e vincoli reali. Un calendario matematicamente possibile non dimostra che le commesse siano vendibili.</p>\n<h2>Quanto regge il piano se cambia una sola ipotesi?</h2>\n<p>Rifai il piano A con la stessa occupazione ma con 100 euro di costi aggiuntivi su ogni giornata di posa, per esempio per una consegna separata inclusa nelle stime di quel gruppo. Il contributo della posa scende a 650; il totale del mese diventa 14 per 650 più 6 per 550, cioè 12.400 euro. Rimangono 400 euro oltre la soglia, non più 1.800. La prova non include altri rincari contemporanei e non presume che il costo aggiuntivo possa essere trasferito al cliente.</p>\n<p>Ora riparti dal piano A originale e togli due giornate di posa che slittano al mese seguente senza sostituzione. Perdi 1.500 euro di contributo del mese corrente e arrivi a 12.300. Se invece mantieni anche il rincaro precedente, applichi il nuovo valore solo alle dodici pose effettive: 12 per 650 più 6 per 550 dà 11.100 euro. Mancano 900 euro. Il calcolo congiunto non somma alla cieca le due perdite calcolate separatamente: quel rincaro non si verifica sulle giornate che non fai.</p>\n<p>Puoi anche isolare un costo a gradino. Supponi che per rendere eseguibile il piano A sia necessario un allestimento da 2.000 euro che il piano B non richiede. Se è un costo del mese aggiuntivo e non già compreso nella produzione, il limite del piano A passa da 12.000 a 14.000 euro; a numeratore invariato, il risultato diventa meno 200. Questa voce non rende ogni posa intrinsecamente peggiore; mostra che quel preciso assetto organizzativo ha un costo da verificare prima di impegnare giorni e mezzi.</p>\n<h2>Un foglio breve che il capocantiere può controllare</h2>\n<p>Usa una riga per famiglia di lavoro omogenea. Registra giornate già ordinate, giornate in trattativa, valore netto previsto per giornata, costo variabile unitario, totale del contributo e provenienza della stima. Scrivi in una cella separata i costi fissi e conserva la loro composizione. Calcola prima il piano sui giorni confermati e poi quello che include i giorni in trattativa, in modo che l’agenda commerciale non sembri capacità già impegnata. Se c’è un vincolo di accesso non ancora verificato, annotalo con la data in cui qualcuno lo controllerà.</p>\n<p>Controlla il modello in tre modi. Aggiungi un giorno di posa compatibile a uno scenario con un giorno libero: il contributo deve salire di 750 euro, non di 1.550. Scambia un giorno di riprese con uno di posa a occupazione uguale: il risultato deve cambiare di 200. Azzera tutte le giornate: il contributo deve essere zero, mentre i 12.000 di costi restano nel perimetro. Se uno dei risultati non torna, cerca prima un costo fisso contato in due posti, un ricavo registrato per commessa e per giorno o un errore nelle unità.</p>\n<p>Non calcolare la media semplice dei contributi unitari se le frequenze sono diverse. Nel piano A la media corretta è 13.800 diviso 20, cioè 690 euro, mentre nel B è 570. La media aritmetica di 750 e 550, pari a 650, presuppone che le due lavorazioni contino allo stesso modo. Usarla per entrambi i piani produrrebbe 13.000 euro e nasconderebbe il deficit del B. Il <a href=\"/strumenti/calcolo-break-even-edile\">calcolatore del break-even edile</a> aiuta a leggere una soglia sintetica; qui sommiamo prima le righe perché il mix non rimane costante.</p>\n<p>Per il consuntivo conserva distinti il rendimento di ogni famiglia e il numero di giorni effettivi. Se al posto delle quattordici pose ne esegui dodici, è una variazione di composizione o capacità; se le pose sono quattordici ma il contributo scende, indaga prezzi, resa e costi unitari. Se succedono entrambe le cose, ricostruiscile separatamente e poi misura l’interazione. Non sostituire i dati previsti con quelli realizzati nello stesso foglio senza tenerne una copia: alla revisione successiva non sapresti più da quale ipotesi eri partito.</p>\n<h2>Come trasformare il risultato in una scelta, senza confonderlo con la cassa</h2>\n<p>Con un piano sotto soglia, la prima decisione è capire se esiste un lavoro adatto da spostare nel calendario, non aumentare indistintamente le ore. Verifica spazio, attrezzature, sequenza di cantiere e finestre concordate. Un intervento di ripresa può essere necessario al completamento o alla relazione con il cliente: il suo contributo più basso non è un motivo per disattendere un impegno. Il confronto serve a comporre i giorni ancora liberi, programmare lotti più efficienti o portare alla prossima offerta i costi che in quella precedente erano stati trascurati.</p>\n<p>Un piano a zero non offre margine di sicurezza. Nel caso illustrativo cinque pose tengono in equilibrio il mese solo con venti giornate eseguibili, gli importi attesi e i costi fissi stimati. Chi programma può scegliere di segnalare insieme il risultato centrale e il risultato nello scenario sfavorevole; deve però esplicitare la prova adottata, non imporre per tutti una percentuale di riserva arbitraria. Quando un prezzo o una consegna non è confermata, attribuisci la verifica a chi ha accesso al contratto o al preventivo del fornitore.</p>\n<p>Infine prendi il piano economico e confrontalo con il calendario monetario. Un lotto sopra soglia prevede materiali e personale prima di un incasso, e la differenza può durare settimane. La <a href=\"/risorse/sal-ritardo-soglia-cassa-cantiere\">prova della data limite di incasso del SAL</a> mostra come controllare il primo giorno sotto un limite di liquidità senza cambiare il valore economico dei lavori. Per decidere il mese servono entrambe le evidenze: prima il contributo che copre la struttura, poi le date a cui denaro, impegni e capacità devono incontrarsi.</p>";
const faq = [
  {
    "q": "Come calcolo il pareggio con lavorazioni diverse?",
    "a": "Moltiplica le giornate di ogni lavorazione per il rispettivo contributo giornaliero. Somma i contributi e sottrai i costi fissi mensili del perimetro."
  },
  {
    "q": "Dove metto il costo della squadra fissa?",
    "a": "Se nel periodo considerato non varia al cambiare delle giornate, includilo fra i costi fissi e non sottrarlo di nuovo dal contributo giornaliero. Tratta separatamente eventuali costi aggiuntivi legati alla giornata."
  },
  {
    "q": "Un calendario a pareggio garantisce che ci sia liquidità?",
    "a": "No. Il pareggio copre i costi economici compresi nel modello; la liquidità dipende dalle date in cui entrate e uscite diventano effettive."
  }
];

export const metadata: Metadata = {
  title: article.title,
  description: article.description,
  alternates: { canonical: pathname },
  openGraph: {
    type: "article",
    authors: [site.authorUrl],
    url,
    title: article.h1,
    description: article.description,
    images: [{ url: cover, width: 1200, height: 630, alt: article.coverAlt }],
  },
  twitter: { card: "summary_large_image", title: article.h1, description: article.description, images: [cover] },
};

export default function GiornateSquadraPareggioPage() {
  const title = article.h1 ?? article.title;
  return (
    <>
      <JsonLd data={[
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description: article.description,
          url,
          mainEntityOfPage: url,
          image: [`${site.domain}${cover}`],
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          author: { "@type": "Person", "@id": site.authorEntityId, name: byline, url: site.authorUrl },
          publisher: { "@id": `${site.domain}/#organization` },
          inLanguage: "it-IT",
        },
        breadcrumbSchema([
          { name: "Home", url: site.domain },
          { name: "Risorse", url: `${site.domain}/risorse` },
          { name: article.title, url },
        ]),
        faqSchema(faq),
      ]} />
      <article className="container-nie max-w-3xl py-16 sm:py-20">
        <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <Link href="/risorse" className="hover:text-brand-600">Risorse</Link>
        </nav>
        <span className="eyebrow">{article.category}</span>
        <h1 className="mt-4 text-[2.2rem] font-extrabold leading-[1.05] sm:text-[3rem]">{title}</h1>
        <p className="mt-5 text-lg text-muted">{article.excerpt}</p>
        <p className="mt-4 text-sm text-muted">
          di <Link href="/chi-sono" rel="author" className="font-semibold text-navy-900">{byline}</Link>
          {" · "}<time dateTime={article.date}>{new Date(article.date + "T12:00:00Z").toLocaleDateString("it-IT", { dateStyle: "long", timeZone: "Europe/Rome" })}</time>
          {" · "}{article.readingTime} di lettura
        </p>
        <figure className="mt-8 overflow-hidden rounded-2xl border border-line">
          <Image src={cover} alt={article.coverAlt ?? ""} width={1200} height={630} priority sizes="(min-width: 768px) 720px, 100vw" className="h-auto w-full object-cover" />
          <figcaption className="px-4 py-2 text-sm text-muted">{article.coverCaption}</figcaption>
        </figure>
        <div className="prose-nie mt-9" data-editorial-body dangerouslySetInnerHTML={{ __html: body }} />
        <section className="prose-nie mt-10" aria-labelledby="faq">
          <h2 id="faq">Domande frequenti</h2>
          {faq.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
        </section>
      </article>
    </>
  );
}
