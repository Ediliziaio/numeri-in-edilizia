import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import { getArticle } from "@/lib/articles";
import { site } from "@/lib/site";

const slug = "fornitura-urgente-cantiere-costo-attesa";
const article = getArticle(slug)!;
const pathname = `/risorse/${slug}`;
const url = `${site.domain}${pathname}`;
const cover = article.cover!;
const byline = site.author;
const body = "<p><strong>Risposta breve.</strong> Prima di pagare una fornitura urgente, confronta il sovrapprezzo con il costo della migliore alternativa fattibile, non con tutto il costo della giornata di cantiere. Conta soltanto ciò che cambia da una scelta all’altra e verifica quali attività si fermano davvero. Nel caso simulato di questa guida l’urgenza costa 390 euro in più, l’attesa senza alternative ne costa 620, ma spostare un’altra lavorazione ne costa 325. Se quella lavorazione è davvero disponibile, aspettare e riprogrammare conviene di 65 euro rispetto all’urgenza. Se non lo è, l’urgenza può diventare la scelta meno cara.</p>\n<h2>Quando il preventivo urgente non basta a decidere</h2>\n<p>Il fornitore telefona alle quattro: il materiale ordinato per domattina non sarà disponibile prima di mercoledì. Un altro può arrivare domani, ma chiede un supplemento. Il capo cantiere pensa alle persone già prenotate; l’ufficio acquisti vede soprattutto la differenza di prezzo. Nessuno dei due numeri, preso da solo, è il costo della decisione. Per confrontarli bisogna sapere se il materiale blocca davvero la prossima fase e se le persone e le attrezzature possono essere impiegate in un altro ordine senza procurare un secondo problema.</p>\n<p>Scrivi la decisione in una frase verificabile, con una data. Per esempio: entro le diciassette scegliamo se acquistare d’urgenza lo stesso kit approvato, attendere un giorno oppure far partire prima la preparazione in una seconda zona già consegnata. Le tre opzioni devono portare allo stesso lavoro finito. Se l’alternativa rapida usa un componente diverso, non è ancora comparabile: devi prima verificare compatibilità, documentazione e accettabilità secondo il progetto. Un prezzo più basso non compensa un articolo che non può essere installato.</p>\n<p>Prima di fare i conti conferma quantità, consegna reale e punto d’arrivo. Un collo disponibile a magazzino non è necessariamente in cantiere quando serve; per contro un trasporto dedicato può essere inutile se scarico, consegna chiavi o verifiche preliminari ritardano ugualmente l’inizio. Fatti dare una finestra di arrivo attendibile, un referente per il ritiro e le condizioni applicabili se salta la consegna. L’urgenza ha valore solo se modifica la sequenza che limita il lavoro, non se anticipa un collo che resterà due giorni in deposito.</p>\n<h2>Costruisci la base comune prima delle differenze</h2>\n<p>Metti in una prima riga quello che spenderesti se il materiale arrivasse regolarmente: prezzo, normale consegna, montaggio ordinario e altri costi già previsti. Non serve attribuire a questa riga ogni euro del cantiere. È un riferimento per cancellare le voci uguali nelle tre colonne. Le cifre che seguono sono incrementi rispetto alla base, non il totale della fattura e non il margine di commessa. L’incremento segnala che cosa paghi in più per fronteggiare il problema, a parità di quantità e qualità.</p>\n<p>Nel nostro esempio, interamente ipotetico e senza IVA, il kit standard costa 2.100 euro e la consegna ordinaria 60. Il fornitore rapido propone lo stesso kit approvato a 2.370 euro e il mezzo dedicato a 180. La spesa standard è 2.160, quella urgente 2.550; la differenza è 390. Puoi arrivare allo stesso risultato sommando i 270 euro di maggior prezzo e i 120 di maggior trasporto. Non sommare 180 per intero ai 270 se hai già riconosciuto i 60 della consegna normale nella base.</p>\n<p>In una situazione reale il fornitore iniziale potrebbe rimborsarti l’ordine oppure applicare una penale di annullamento. Se già non puoi recuperare una quota, annota quanto non puoi evitare a prescindere da ciò che scegli, e separalo da eventuali penali che nascono solo cambiando fornitore. Non è la stessa cosa per la cassa del giorno: l’esborso può rimanere rilevante anche se ormai non orienta la scelta. Tieni una riga di costo decisionale e una nota separata con data e importo dei pagamenti attesi, senza fonderle in un unico numero.</p>\n<h2>Distingui attesa ferma e attesa riprogrammata</h2>\n<p>Se attendi il materiale, guarda quali attività di domani hanno davvero quel prerequisito. Nel nostro caso il montaggio nella zona A lo ha; la preparazione della zona B no. Ciononostante la seconda zona aiuta soltanto se è libera, i disegni sono confermati, il personale ha le attrezzature e si può terminare una porzione utile. Spostare una squadra per cominciare un lavoro destinato a fermarsi a metà spesso crea due interruzioni al posto di una. Chiedi al responsabile non solo dove andranno le persone, ma che cosa potranno chiudere.</p>\n<p>La guida alla programmazione del <a href=\"https://www.gao.gov/products/gao-16-89g\">Government Accountability Office</a> spiega come collegare le attività in sequenza e riconoscere quelle che condizionano le scadenze. Qui il principio è utile in piccolo: non occorre costruire un diagramma sofisticato, ma sapere chi aspetta cosa e quale evento fa slittare davvero la consegna. È un riferimento metodologico, non una norma italiana né una fonte dei prezzi di questo esempio. Il tuo programma può partire da righe semplici purché le dipendenze si possano discutere e verificare.</p>\n<p>Se la zona B è disponibile e anticiparne i lavori non sposta altre attività, registra solo le conseguenze addizionali. Nel caso, riprogrammare comporta 110 euro di movimentazioni extra, 45 per tenere protetto il materiale di B fuori dal normale deposito, 60 di coordinamento aggiuntivo e 110 per riorganizzare un ritiro già fissato. Il totale è 325. Le ore di posa di B, che avresti pagato comunque più avanti, non si aggiungono al totale. Fai invece annotare l’eventuale differenza di ore causata dal doppio trasferimento: se è già compresa nella movimentazione da 110, non conta una seconda volta.</p>\n<p>Con la squadra ferma oppure non trasferibile, l’attesa ha un profilo diverso. Supponiamo 260 euro per una proroga del noleggio, 180 per uno spostamento del servizio esterno già prenotato e 180 per un turno di recupero effettivamente necessario. Totale 620. Non c’è una voce «una giornata di squadra» aggiunta per principio. Se le persone sono stipendiate, il loro costo è già nel periodo. La perdita può incidere perché si pagheranno davvero straordinari, si rinuncerà a una lavorazione alternativa verificata o si allungherà la commessa. Il numero deve descrivere quale conseguenza avviene, non quanto costa mediamente il personale ogni mattina.</p>\n<h2>La soglia è il costo dell’alternativa migliore</h2>\n<p>Con tre opzioni realmente fattibili, la soglia per l’urgenza è 325 euro: è il costo dell’alternativa meno onerosa che accetta l’attesa. L’urgenza effettiva da 390 la supera di 65. Se fare prima B è impossibile, il riferimento diventa 620 e l’urgenza fa risparmiare 230 rispetto all’attesa ferma. Il prezzo massimo da accettare per una consegna rapida non è dunque un listino unico. Cambia quando mutano accesso, disponibilità della squadra, noleggi e impegni verso chi lavora dopo di voi.</p>\n<p>Metti in conto una verifica che possa cambiare la scelta. Se anticipare B richiede una proroga aggiuntiva del mezzo da 260 euro, il totale di B salirebbe a 585, non a 325. Al momento non serve inventare una probabilità per ottenere un numero dall’apparenza precisa: basta chiedere quale condizione fa scattare la proroga e se può essere confermata prima del termine dell’offerta urgente. Se l’incertezza rimane, conserva entrambi gli scenari e scrivi in anticipo quale rischio la commessa può sopportare.</p>\n<p>Se hai una frequenza misurata e un campione confrontabile, la sensibilità si può esprimere anche con una soglia aritmetica. Qui il vantaggio normale di B è 65 euro e l’eventuale extracosto è 260. In un confronto puramente economico e ripetuto, 65 diviso 260 fa 25 per cento: sopra quella frequenza ipotetica la scelta da 325 più il rischio medio supera i 390 dell’urgenza. Non è una previsione né un invito a usare quella percentuale per ogni commessa. Una scadenza con conseguenze rilevanti e non recuperabili richiede comunque un giudizio separato: una media non protegge dal singolo caso più costoso.</p>\n<h2>Controlli da completare prima dell’ordine</h2>\n<p>Una scheda interna può avere una riga per opzione e colonne semplici: consegna confermata, attività dipendenti, risorsa spostabile, costo incrementale, impegno di cassa, dato da confermare e nome del responsabile della verifica. Accanto a ogni importo specifica se viene da un preventivo, da una conferma telefonica poi annotata o da una stima. Scrivi la stessa unità sullo stesso rigo: euro per intero lavoro anziché mischiare ore, forfait e percentuali non convertite.</p>\n<p>Verifica la validità del prezzo rapido e l’ultimo momento utile per confermarlo. Dall’altro lato chiedi alla squadra quale parte di B può chiudere senza intaccare tempi o qualità, e al noleggiatore se una variazione di orario cambia davvero la tariffa. Se nessuno sa quando entra il materiale o quale fascia è libera, segnala la decisione come provvisoria: un foglio pieno di cifre non rimuove un vincolo non chiarito. Può essere utile fissare un orario entro il quale richiamare chi dà l’assenso allo spostamento.</p>\n<p>Per scegliere non servono vantaggi generici come «manteniamo buoni i rapporti» senza dettagli. Se l’urgenza evita un disservizio al cliente, specifica quale impegno tutela e da che cosa dipende. Se cambia una scadenza contrattuale, non stimarne conseguenze legali senza leggere le condizioni e coinvolgere chi ne è responsabile. L’analisi economica individua le opzioni e la comparazione numerica; la decisione non trasforma in certa una consegna promessa né certifica che un sostituto sia ammesso dal progetto.</p>\n<p>Separare il costo di una scelta dalle spese che comunque ricadono sulla commessa evita errori simili a quelli nel <a href=\"/risorse/ripartire-costi-indiretti-due-cantieri\">riparto dei costi indiretti fra cantieri</a>. Sono però due domande diverse: lì ripartisci costi comuni, qui confronti come una decisione li cambia. Né il totale urgente né l’importo della posa rispondono alla domanda senza guardare le conseguenze su attese, risorse e ordini già impegnati.</p>\n<h2>Se esiste un ordine parziale, confronta anche quello</h2>\n<p>Non tutte le alternative rapide richiedono di sostituire l’intero ordine. Se il lavoro di domani usa soltanto una parte del kit, puoi chiedere se è fattibile ritirare quella parte con consegna separata e ricevere il resto nella data standard. Ha senso solo se il materiale parziale consente di completare un blocco utile senza lasciarlo esposto o incompleto. Fatti confermare la compatibilità fra i lotti e i costi della seconda consegna: una consegna economica sul primo collo può diventare cara quando restano fermi altri pezzi indispensabili.</p>\n<p>Immagina che il venditore confermi per iscritto 190 euro incrementali per il lotto urgente e che il resto possa arrivare al prezzo standard. La quarta alternativa batterebbe sia i 325 della riprogrammazione sia i 390 dell’urgenza integrale, ma solo se non aggiunge una seconda mobilitazione della squadra. Se per chiudere quella zona serve un ritorno da 160 euro effettivamente quotato e non già compreso, il totale sale a 350 e la riprogrammazione da 325 torna in testa. Le cifre sono ipotetiche; la domanda reale è che cosa puoi chiudere con il primo arrivo, non quanti colli hai anticipato.</p>\n<p>Fai segnare sul preventivo che cosa resta escluso, chi organizza le due consegne e quando termina il primo blocco di lavoro. Se il cantiere prevede vincoli di accesso per fasce orarie o squadre diverse, fai confermare anche il coordinamento, non soltanto l’orario di arrivo. Un piano in due passaggi ha una sua logica solo se la seconda visita non ripete gli stessi allestimenti e non crea una verifica dimenticata nel mezzo. Un’alternativa che sembrava più economica può diventare più incerta proprio perché raddoppia il numero dei passaggi da concordare.</p>\n<p>Infine considera chi possiede la decisione quando l’orario stringe. È comune che acquistare sia facile, mentre spostare una squadra richieda più telefonate: il processo tenderà verso l’opzione che si può autorizzare subito. Decidi con anticipo chi conferma il programma e chi approva un supplemento, anche quando il responsabile abituale non è reperibile. Conserva con l’ordine il motivo della scelta e il dato ancora aperto. Non serve una relazione lunga: una riga chiara rende possibile rileggere il caso una settimana dopo senza ricostruire decisioni affidate alla memoria.</p>\n<h2>La verifica dopo la consegna</h2>\n<p>Una volta ricevuto il materiale, confronta la decisione con il consuntivo. Se avete atteso riprogrammando, controlla se B è stata davvero completata e quante movimentazioni sono state necessarie. Se avete approvato la consegna urgente, confronta ora effettiva e inizio del lavoro: se il collo è rimasto fermo perché la zona non era pronta, registra la causa. Quel dato serve più di una classifica generica dei fornitori. Mostra dove si è spezzato il nesso tra arrivare prima e lavorare prima.</p>\n<p>Non correggere il vecchio preventivo a ritroso per far sembrare inevitabile la scelta fatta. Conserva le stime originali, aggiungi il dato effettivo e specifica quali costi erano evitabili, quali erano già dovuti e quali non si sono materializzati. Dopo alcuni casi simili, cerca un pattern concreto: ordini troppo vicini alla posa, consegne senza conferma, attività alternative che non sono mai davvero pronte. Solo così il premio d’urgenza smette di essere una voce imprevista e diventa un segnale che il processo sta chiedendo una correzione.</p>\n<p>Se il medesimo ritardo ricompare, prova una misura piccola prima di cambiare tutto il sistema. Potresti confermare i tempi al momento di fissare la squadra, oppure chiedere un secondo riscontro il giorno prima per i materiali irreperibili sul posto. Definisci cosa dovrebbe migliorare: meno trasporti dedicati non accompagnati da un vero anticipo, meno attività aperte a metà o meno turni di recupero. Se invece i rinvii sono concentrati nello stesso punto della sequenza, può essere più efficace spostare il momento di approvazione o predisporre una lavorazione alternativa realmente pronta. L’obiettivo non è abolire ogni urgenza, ma pagare la rapidità soltanto quando produce un vantaggio verificabile.</p>";
const faq = [
  {
    "q": "Come confronto una fornitura urgente con l’attesa?",
    "a": "Somma soltanto i sovraccosti rispetto alla base normale e confronta l’urgenza con la migliore alternativa realmente fattibile, inclusa un’eventuale riprogrammazione."
  },
  {
    "q": "Devo contare un’intera giornata della squadra?",
    "a": "Non per principio. Conta soltanto quello che cambia, come recuperi da pagare, noleggi prorogati o lavori alternativi realmente perduti, evitando doppioni."
  },
  {
    "q": "Quando vale la pena chiedere una consegna parziale?",
    "a": "Se permette di completare un blocco utile senza far duplicare trasferimenti, allestimenti e controlli. Confronta il costo di entrambi gli arrivi con l’ordine standard."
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

export default function FornituraUrgentePage() {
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
