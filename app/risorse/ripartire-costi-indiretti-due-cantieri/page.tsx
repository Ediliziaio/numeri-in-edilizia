import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import { getArticle } from "@/lib/articles";
import { site } from "@/lib/site";

const slug = "ripartire-costi-indiretti-due-cantieri";
const article = getArticle(slug)!;
const pathname = `/risorse/${slug}`;
const url = `${site.domain}${pathname}`;
const cover = article.cover!;
const byline = site.author;
const body = "<p><strong>Risposta breve.</strong> Per ripartire i costi indiretti di produzione fra due cantieri, separa prima le spese che puoi attribuire direttamente. Raggruppa quelle comuni per attività e scegli, per ogni gruppo, la misura che ne spiega l'uso: per esempio ore di squadra per la logistica ricorrente e ore del tecnico per il coordinamento. Con un fondo di 9.000 euro la scelta della base non cambia il risultato complessivo, se tutto il fondo è assegnato, ma può cambiare quale commessa sembra più conveniente. Per questo conviene confrontare almeno due basi prima di ricavare una regola di preventivazione.</p>\n<h2>La domanda da risolvere non è quanto pesa tutta la struttura</h2>\n<p>Immagina una ditta che deve decidere se ripetere una ristrutturazione simile al cantiere A o inseguire un lavoro simile al cantiere B. Nel primo lavoro ci sono materiali di valore e meno ore di squadra; nel secondo quasi tutto si gioca sulla posa. A richiede però che il tecnico torni spesso per coordinare più lavorazioni. Se l'ufficio spalma le spese condivise sul fatturato, A riceve la quota maggiore. Se le spalma sulle ore degli operai, la riceve B. Nessuno dei due risultati è automaticamente corretto: ciascuno racconta una storia diversa su ciò che ha consumato risorse.</p>\n<p>Qui si misura l'uso di servizi produttivi comuni da parte di lavori attivi nello stesso periodo. È un problema diverso dal costo della capacità rimasta ferma, che si può osservare con il <a href=\"/risorse/costo-ore-vuote-impresa-edile\">prospetto delle ore vuote</a>, e anche dal censimento dei <a href=\"/risorse/costi-di-struttura-impresa-edile\">costi di struttura dell'impresa</a>. Non si parte dall'idea di caricare qualsiasi spesa sui cantieri. Si parte da una domanda pratica: il lavoro che ha richiesto il doppio del coordinamento compare davvero come più impegnativo nella vista del titolare?</p>\n<p>L'<a href=\"https://www.fondazioneoic.eu/wp-content/uploads/2024/11/2024-03-OIC-23-Lavori-in-corso-su-ordinazione.pdf#page=10\">OIC 23, paragrafi 32–36</a>, distingue costi direttamente riferibili e costi indiretti di produzione e richiama criteri coerenti e razionali per l'imputazione. Qui il richiamo serve a distinguere concettualmente i perimetri. Il metodo e il caso sono di controllo interno: non stabiliscono come rilevare le rimanenze, quali spese siano fiscalmente deducibili o cosa fatturare al committente. Una vista che aiuta a scegliere fra due offerte non sostituisce le regole del bilancio né le verifiche di chi lo prepara.</p>\n<h2>Prima classifica ogni costo, poi scegli la base</h2>\n<p>Prendi una chiusura mensile e individua le voci che hanno una destinazione dimostrabile. Il noleggio della piattaforma per la sola commessa A va su A. Lo stesso vale per il sopralluogo specialistico fatturato esclusivamente a quel cantiere. Non conviene rimettere quelle cifre nel fondo comune perché una seconda ripartizione darebbe una quota persino a B. Conserva una colonna «già attribuito direttamente» accanto al totale del documento: è un controllo semplice per intercettare il doppio conteggio.</p>\n<p>Nel fondo comune entrano solo costi produttivi che, nell'analisi, servono più lavori e non sono già stati imputati. Nell'esempio ci sono 3.600 euro per la gestione ordinaria del deposito operativo e per il supporto logistico comune, più 5.400 euro per il coordinamento tecnico condiviso. La contabilità usa registrazioni separate per questi due gruppi. Le consegne straordinarie identificabili rimangono dirette; l'amministrazione aziendale, la promozione, le imposte e gli interessi rimangono fuori dal calcolo illustrato. Tenere un costo fuori da questa vista non significa che l'impresa smetta di sostenerlo.</p>\n<p>Per ciascun gruppo scrivi il nesso prima di scegliere un numero. Le ore di squadra sono una prima approssimazione della logistica se il deposito serve le squadre in modo abbastanza uniforme durante il lavoro. Se il deposito è usato quasi soltanto da una commessa con molti materiali ma poca posa, meglio una misura verificabile di prelievi, volumi o movimentazioni. Il coordinamento tecnico segue invece il tempo documentato per sopralluoghi, risoluzione di interferenze e allineamento con le altre imprese, non le ore di lavoro degli operai. Non moltiplicare le misure se non riesci a mantenerle.</p>\n<p>I ricavi possono servire come confronto veloce quando i lavori hanno composizione e prezzi abbastanza omogenei. Non dimostrano, da soli, quale cantiere abbia richiesto maggiore impegno. Se un lavoro cresce di valore perché include una fornitura costosa, usare il suo prezzo come base lo appesantisce anche quando la struttura non cambia. Per isolare questo effetto, nel resoconto di prova calcola prima i risultati scegliendo una sola base e poi usa due gruppi separati: così vedrai quale passaggio sposta il risultato.</p>\n<h2>Due cantieri e 9.000 euro: i tre calcoli a confronto</h2>\n<p>Il caso è simulato. Nello stesso mese A presenta 80.000 euro di ricavi gestionali comparabili, 64.000 di costi diretti, 160 ore di squadra e 44 ore di coordinamento. B presenta 40.000 euro di ricavi gestionali, 31.000 di costi diretti, 240 ore di squadra e 16 ore di coordinamento. Ricavi e costi riguardano attività dello stesso periodo e sono espressi senza IVA per semplicità; non stiamo usando gli importi degli incassi né il valore totale dei contratti. Prima del fondo comune A contribuisce per 16.000 euro e B per 9.000. Il totale iniziale è 25.000 euro.</p>\n<p>Prima prova: ripartizione per ore di squadra. Si dividono 9.000 euro per 400 ore e si ottengono 22,50 euro per ora. A riceve 3.600 euro e resta con 12.400 euro, pari al 15,5% dei suoi ricavi. B riceve 5.400 euro e resta con 3.600 euro, pari al 9%. In questa lettura A sembra nettamente migliore in percentuale. Si sta implicitamente supponendo che anche il carico dell'ufficio tecnico cresca come le ore degli operai: un presupposto che occorre poter motivare.</p>\n<p>Seconda prova: ripartizione per ricavi. A vale due terzi dei 120.000 euro, quindi riceve 6.000 euro; B vale un terzo e ne riceve 3.000. Dopo la quota, il risultato di A è 10.000 euro, pari al 12,5%, e quello di B è 6.000 euro, pari al 15%. A resta avanti in euro assoluti, ma B sale al primo posto per percentuale sui propri ricavi. L'inversione non dipende da un errore delle formule. Dipende da un criterio che tratta 1 euro di ricavo come se chiedesse lo stesso ai servizi comuni, qualunque sia il lavoro da cui proviene.</p>\n<p>Terza prova: due basi distinte. La logistica vale 3.600 euro divisi per 400 ore di squadra, cioè 9 euro per ora. A riceve 1.440 euro, B ne riceve 2.160. Il coordinamento vale 5.400 euro divisi per 60 ore tecniche, cioè 90 euro per ora; A riceve 3.960 euro e B ne riceve 1.440. Le due quote complessive sono 5.400 e 3.600 euro. I risultati dopo il fondo sono rispettivamente 10.600 e 5.400 euro, ossia 13,25% e 13,5%. Il fondo finale è sempre 9.000 euro e il risultato combinato resta 16.000 euro, prima dei costi rimasti fuori. Il vantaggio percentuale di B nella terza lettura è appena un quarto di punto.</p>\n<h2>Una prova di sensibilità prima di cambiare i preventivi</h2>\n<p>Quando lo scarto è piccolo, verifica se resiste a una rettifica realistica dei driver. Supponi che quattro ore di coordinamento registrate su A riguardino invece B. È una correzione di attribuzione a totale invariato, non quattro ore in più lavorate. Il tasso resta 90 euro, A riceve 360 euro di costo in meno e B 360 euro in più. Il risultato di A sale a 10.960 euro, pari al 13,7%, quello di B scende a 5.040 euro, pari al 12,6%. L'ordine percentuale cambia, nonostante l'impresa abbia speso la stessa cifra. Quel primo quarto di punto non è dunque una buona ragione per cambiare listino.</p>\n<p>Usa questa prova per chiedere che cosa distingue davvero i lavori. A potrebbe aver richiesto una scelta tardiva del cliente ripetuta su più riunioni. In quel caso è più utile studiare come fissare le approvazioni prima dell'avvio che aggiungere indiscriminatamente una percentuale a tutte le offerte dello stesso importo. B potrebbe assorbire molta logistica perché il materiale esce in poche consegne ben organizzate oppure perché le squadre tornano al deposito molte volte. Due attività con identiche ore in cantiere possono chiedere servizi diversi. Il passo successivo è registrare il dato che discrimina il caso, non difendere il foglio a oltranza.</p>\n<p>Il confronto tra commesse richiede anche di esplicitare la decisione. Se valuti quanto denaro lascia un lavoro, guarda gli euro dopo la quota e gli altri costi pertinenti. Se confronti l'efficienza commerciale di due offerte, puoi usare la percentuale sui ricavi ma devi segnalare perimetro e incertezze. Se la squadra o il tecnico sono il vincolo per accettare un terzo cantiere, confronta anche il contributo per ora della risorsa scarsa. Non leggere una differenza di percentuale come una risposta universale a tre domande diverse.</p>\n\n<h2>Imposta il foglio in modo che un'altra persona possa rifare il conto</h2>\n<p>Usa una tabella con una riga per commessa e colonne per ricavo comparabile, costi diretti, ore di squadra e ore tecniche. Registra il periodo e la fonte vicino ai dati: riepilogo delle ore approvate, calendario tecnico, costi già imputati e fonte della misura economica. In una seconda tabella tieni un rigo per ciascun fondo, con importo, base scelta, denominatore, data dell'estrazione e voci escluse. È più facile correggere la provenienza di un numero se non è sepolta in una formula che moltiplica mezze celle del foglio.</p>\n<p>La formula per ogni gruppo è: quota del cantiere uguale al costo del gruppo moltiplicato per le unità di quel cantiere divise per le unità complessive del gruppo. Somma poi le quote dei diversi gruppi per ottenere l'indiretto attribuito al lavoro. Nel caso della logistica, per esempio, la cella di A è 3.600 per 160 diviso 400. La percentuale dopo gli indiretti è il risultato diviso per il ricavo dello stesso periodo; se il ricavo è zero o non comparabile, lascia vuota la percentuale e spiega perché. Non riempirla con zero: sarebbe un dato diverso.</p>\n<p>Fa' tornare i gruppi uno per uno, non soltanto il totale generale. Se il foglio ripartisce tutti i 5.400 euro tecnici ma attribuisce alla logistica 3.660 anziché 3.600, un'altra formula potrebbe compensare lo scarto nascondendolo nel totale. Controlla che il denominatore includa solo le commesse nel perimetro e che ogni ora sia contata una volta. Se alcune ore sono in attesa di attribuzione, segnala la parte non riconciliata e non inventare un cantiere destinatario. Con arrotondamenti ai centesimi documenta a parte l'eventuale differenza residua, senza alterare i dati misurati.</p>\n<p>Prevedi esplicitamente il caso in cui non ci siano unità utilizzabili per un fondo: niente divisione e nessuna quota automatica. Per esempio, se il tecnico non ha ancora chiuso i rapportini oppure lavora in preparazione su opere fuori periodo, registra il costo non attribuito e separa le due cause. Una parte può diventare imputabile dopo una verifica, un'altra potrebbe restare fuori dalla vista del mese. Non correggere l'assenza del dato passando ai ricavi di nascosto. Il confronto con i periodi precedenti perderebbe significato senza un motivo registrato.</p>\n<h2>Dal consuntivo del mese al prossimo preventivo</h2>\n<p>I 90 euro per ora tecnica dell'esempio sono una quota ricostruita a fine mese, non una tariffa professionale né un costo incrementale. Per stimare nuovi lavori usa una base programmata ragionevole, controllata su periodi rappresentativi, e moltiplica il tasso di riferimento per le ore attese. Se in un mese la domanda cala o il tecnico è assente, riallocare meccanicamente il fondo fra le poche commesse attive può nascondere la capacità inutilizzata. La quota per cantiere e la riconciliazione delle risorse non assorbite sono perciò due viste da tenere collegate ma separate.</p>\n<p>Per proseguire il caso, due lavori futuri prevedono entrambi 100 ore di squadra. Il primo richiede, nella stima, 12 ore tecniche, l'altro ne richiede 20. Usando soltanto per illustrazione i riferimenti di 9 e 90 euro, i due preventivi riporterebbero entrambi 900 euro per la logistica, ma rispettivamente 1.080 e 1.800 euro per il coordinamento. Le quote complessive sarebbero 1.980 e 2.700 euro. La differenza di 720 euro non è un prezzo da imporre al cliente: è un motivo per discutere sopralluoghi, passaggi decisionali e perimetro prima di definire il prezzo.</p>\n<p>Conserva una versione del criterio quando formuli il preventivo. Al consuntivo confronterai prima le ore usate con quelle preventivate a tasso invariato, poi l'effetto dell'eventuale variazione del tasso o del fondo. Se la nuova opera si rivela diversa, appunta che cosa è cambiato: più riunioni, condizioni di accesso, servizi di deposito o lavoro tecnico a beneficio di altri cantieri. Vedere quello che è cambiato è più utile di sostituire la formula precedente nella stessa cella e perdere la possibilità di confrontare le due versioni.</p>\n<h2>Quando tenere il criterio semplice e quando dividerlo</h2>\n<p>Se ore e ricavi danno quote simili per mesi su lavori omogenei, una base semplice può essere sufficiente per la decisione interna. Se invece cambiano sistematicamente il giudizio quando confronti lavori a forte contenuto di fornitura con lavori a forte contenuto di posa, chiedi quale servizio comune causa la differenza. Misura il secondo driver per un periodo pilota e verifica che due persone riescano a ottenere lo stesso risultato dalla stessa fonte. Solo allora valuta se vale la pena mantenere due gruppi anziché uno.</p>\n<p>Il controllo minimo prima di usare il numero è pratico: puoi spiegare perché una voce sta nel fondo, chi ha misurato l'attività, quale lavoro si è preso ciascuna quota e quanto rimane non attribuito? Se la risposta è sì, la percentuale diventa una base di discussione invece di un verdetto. Per confronti più ampi mantieni anche il <a href=\"/risorse/confrontare-commesse-edili-perimetro-numeri\">perimetro omogeneo delle commesse</a>; la ripartizione degli indiretti risolve una parte del giudizio, non corregge da sola ricavi non comparabili, ore mancanti o costi diretti classificati male.</p>";
const faq = [
  {
    "q": "Qual è la formula di ripartizione per ogni cantiere?",
    "a": "Moltiplica il costo del gruppo per le unità della singola commessa e dividi per le unità totali della base. Calcola ogni fondo separatamente, poi somma le quote."
  },
  {
    "q": "Si possono ripartire tutti i costi in base ai ricavi?",
    "a": "Come verifica comparativa sì; come criterio stabile solo se i ricavi rappresentano ragionevolmente l'uso dei servizi del fondo. Una fornitura molto costosa può distorcere il risultato."
  },
  {
    "q": "La ripartizione cambia il risultato complessivo dei due cantieri?",
    "a": "No, se costi, ricavi e fondo restano identici e il fondo è assegnato interamente. Cambia la distribuzione del risultato tra i due lavori."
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

export default function RipartizioneCostiIndirettiPage() {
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
