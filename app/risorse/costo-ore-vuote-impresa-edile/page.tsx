import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd, breadcrumbSchema, faqSchema } from "@/components/JsonLd";
import { getArticle } from "@/lib/articles";
import { site } from "@/lib/site";

const slug = "costo-ore-vuote-impresa-edile";
const article = getArticle(slug)!;
const pathname = `/risorse/${slug}`;
const url = `${site.domain}${pathname}`;
const cover = article.cover!;
const byline = site.author;
const body = "<p><strong>Risposta breve.</strong> Per stimare il costo delle ore vuote, prendi i costi fissi che vuoi osservare e dividili per le ore che una squadra potrebbe lavorare in condizioni realistiche. Moltiplica la quota oraria per le ore rimaste senza una commessa compatibile. Con €18.000 di costi fissi, 900 ore utilizzabili e 720 ore effettivamente assegnate, il riferimento è €20 l’ora: 180 ore vuote valgono €3.600 di struttura non assorbita. Non sono un nuovo pagamento né un risparmio ottenibile automaticamente.</p>\n<h2>Perché misurare le ore vuote separatamente dai cantieri</h2>\n<p>È venerdì. La settimana prossima due squadre hanno lavori confermati, mentre alla terza manca una giornata perché un cliente non consegnerà le chiavi. Nel riepilogo di fine mese il lavoro rimandato non appare tra le commesse svolte. Affitto del deposito, coordinamento e altri impegni mensili, invece, restano. Se dividi tutte le spese sulle sole ore lavorate, i cantieri regolari sembrano più costosi. Il conto torna, ma diventa difficile individuare ciò che è successo: non necessariamente lavori eseguiti peggio, bensì una parte di capacità rimasta inutilizzata.</p>\n<p>Il problema interessa chi organizza le squadre, chi fa i prezzi e chi decide se prendere un nuovo ordine. A ciascuno serve un dato diverso. Al responsabile della programmazione interessano ore, giorni, competenze e luogo; a chi prepara l’offerta interessa un riferimento non stravolto da un singolo mese scarico; al titolare interessa quanta struttura resta da coprire. Un prospetto utile conserva questi livelli distinti e permette di partire dalla cifra per ritrovare, per esempio, la squadra e le due mattine diventate libere.</p>\n<p>Questa guida usa un esempio inventato e un modello di controllo interno. Non riguarda la retribuzione delle ore di un lavoratore, il calcolo della fattura da mandare a un cliente né il bilancio civilistico. Se vuoi calcolare il costo aziendale per ora di lavoro, il punto di partenza è la <a href=\"/risorse/costo-orario-manodopera-edile\">guida al costo orario della manodopera</a>. Qui misuriamo un fenomeno diverso: quanta parte di un gruppo di costi fissi, definito prima, non viene attribuita all’attività del periodo con la regola scelta.</p>\n<h2>Prima della formula: che cosa conta come ora utilizzabile</h2>\n<p>Non partire dalle ore teoriche di calendario. Parti dalla capacità programmabile della squadra, nello stesso mese al quale appartengono i costi. Dalle ore teoriche togli le assenze già note, le chiusure previste, la formazione pianificata e le attività interne ricorrenti che hai scelto di trattare fuori dalla capacità di commessa. Tieni traccia delle esclusioni, perché cambiare definizione tra mesi rende il confronto poco utile. Distingui sempre le ore-persona dalle ore-squadra: cinque persone presenti due ore rappresentano dieci ore-persona, non due.</p>\n<p>In questa analisi un’ora utilizzabile è un’ora che, al momento in cui fissi il piano, potrebbe essere assegnata a un lavoro compatibile. Questo non significa che sarà fatturabile separatamente. Una ristrutturazione a prezzo concordato può includere attività indispensabili il cui tempo non compare in fattura come unità. Se quelle attività appartengono al cantiere e assorbono capacità, rientrano nella ricostruzione delle ore attribuite al lavoro.</p>\n<p>Il viaggio da un cliente all’altro merita una regola esplicita. Un trasporto richiesto per una commessa specifica può essere associato a quella commessa, purché il criterio sia documentato e coerente. Il riordino ordinario del deposito può invece essere tra le attività previste fuori dal monte ore utilizzabile. Non spostare tutte le ore difficili da classificare nella stessa casella. Una mattina trascorsa ad aspettare una chiave, con la squadra già impegnata su un cantiere e non spostabile, aiuta a leggere un impedimento diverso da una mattina mai assegnata.</p>\n<p>Prendi la <a href=\"https://www.accaglobal.com/uk/en/student/exam-support-resources/foundation-level-study-resources/ma1/technical-articles1/production-volume.html\">misura della capacità rispetto alle ore previste proposta da ACCA</a> come riferimento per tenere distinto l’uso delle ore dall’efficienza. Per la tua impresa la traduzione pratica è questa: prima guarda se le squadre avevano un lavoro assegnato, poi verifica che cosa sono riuscite a produrre con le ore assegnate. Non sommare i due problemi come se avessero la stessa soluzione.</p>\n<h2>Il calcolo: 900 ore disponibili, 720 assorbite</h2>\n<p>Considera tre squadre per un totale di 1.080 ore-persona teoriche nel mese. Ne escludi 180: 120 di assenze e chiusure già previste, 60 di formazione e attività interne programmate. Rimangono 900 ore utilizzabili. Per semplicità, le squadre hanno un profilo operativo abbastanza simile e hai scelto una sola base comune. Se invece una squadra posa serramenti e l’altra esegue demolizioni specialistiche, ripeti il calcolo per bacini distinti prima di sommare le cifre.</p>\n<p>Supponi €18.000 di costi fissi effettivi nel periodo per il gruppo di voci che stai osservando. Nell’esempio il gruppo comprende deposito, software, assicurazioni e funzioni di coordinamento; esclude i materiali, i subappalti imputati ai cantieri e la manodopera già considerata altrove. È una scelta convenzionale, non un elenco da copiare nel tuo piano dei conti. Scrivi accanto a ogni voce dove compare nel report, così chi lo usa può accorgersi se lo stesso costo è già nei costi diretti di una commessa.</p>\n<div class=\"overflow-x-auto\"><table><thead><tr><th scope=\"col\">Voce del mese</th><th scope=\"col\">Come si calcola</th><th scope=\"col\">Risultato</th></tr></thead><tbody><tr><td>Capacità utilizzabile programmata</td><td>1.080 ore teoriche meno 180 ore escluse</td><td>900 ore</td></tr><tr><td>Quota oraria di riferimento</td><td>€18.000 divisi per 900 ore</td><td>€20/ora</td></tr><tr><td>Uso della capacità</td><td>720 ore attribuite divise per 900</td><td>80%</td></tr><tr><td>Quota attribuita ai lavori</td><td>720 ore attribuite per €20</td><td>€14.400</td></tr><tr><td>Capacità inutilizzata</td><td>900 ore utilizzabili meno 720 attribuite</td><td>180 ore</td></tr><tr><td>Quota non assorbita</td><td>180 ore inutilizzate per €20</td><td>€3.600</td></tr><tr><td>Riconciliazione</td><td>€14.400 attribuiti più €3.600 non assorbiti</td><td>€18.000</td></tr></tbody></table></div>\n<p>I €3.600 non diventano una nuova riga da sottrarre una seconda volta. Sono parte dei €18.000 iniziali. Rappresentano il pezzo del costo fisso che, a quel tasso, non hai associato alle ore di commessa. Il vantaggio di mostrarli a parte è poter chiudere il conto e rendere visibile il motivo per cui i lavori del periodo, pur andando come previsto, possono non bastare a sostenere la struttura.</p>\n<p>Nell’esempio costo fisso effettivo e costo a budget coincidono volontariamente. Se avevi fissato il riferimento a €20 l’ora su €18.000 a budget, ma il costo effettivo è €19.200, il conto è diverso: €14.400 attribuiti ai lavori, €3.600 di volume inutilizzato al tasso fissato e €1.200 di spesa aggiuntiva rispetto al budget. Le tre righe riconciliano €19.200. Così una spesa imprevista del deposito non viene scambiata per un problema di ore vuote. E se un costo si ripete, prima di cambiare il tasso identifica il contratto o il processo che l’ha generato.</p>\n<h2>Che cosa succede se dividi per le 720 ore effettive</h2>\n<p>La seconda lettura è altrettanto semplice: €18.000 divisi per 720 fa €25 l’ora. Una commessa che ha usato 120 ore riceve €3.000, invece dei €2.400 che le assegneresti a €20. Sono €600 in più senza che quel lavoro abbia consumato un’ora in più. La stessa cosa accade su ogni commessa, in proporzione alle sue ore. I due prospetti non litigano sui costi complessivi del mese; rispondono a domande diverse.</p>\n<p>Con i €25 vedi quanto peserebbe tutta la struttura se la distribuissi sui soli lavori eseguiti nel mese. È utile come segnale di copertura, per esempio se il volume più basso sembra destinato a ripetersi. Con i €20 e la riga separata da €3.600 vedi quanto è stato assorbito a capacità di riferimento, e quanto manca per via del volume. Questa è la vista più leggibile per individuare una settimana scarica senza penalizzare nel confronto una squadra che ha consegnato alla produttività prevista.</p>\n<p>Una terza lettura può servire quando il titolare deve fissare prezzi per il prossimo trimestre. Se dopo aver controllato ordini, tempi e composizione delle squadre ti aspetti meno lavoro in modo stabile, simulare un riferimento inferiore per la capacità o una struttura più leggera ha senso. Aumentare il prezzo di tutte le offerte non è l’unica risposta, e potrebbe non essere praticabile. Non costruire però un listino su 900 ore se i dati e i lavori confermati suggeriscono che quella capacità non è raggiungibile per mesi: un buon riferimento stabile non deve diventare un obiettivo immaginario.</p>\n<h2>Come trovare la causa invece di distribuire la differenza</h2>\n<p>Per ogni vuoto registra cinque elementi: risorsa, ore-persona, data, motivo osservato e azione successiva. Scrivi come osservazione «il materiale per la posa non è arrivato prima di martedì», non «la squadra non rende». Se non c’è evidenza del motivo, usa una categoria provvisoria e assegna a qualcuno il controllo. Una riga chiara vale più di un grafico molto preciso che nessuno può ricondurre al calendario.</p>\n<p>Dividi i vuoti che riesci a verificare in almeno tre casi. Primo: manca una commessa confermata. In questo caso il titolare può confrontare le ore libere con i lavori già preventivati che potrebbero davvero partire. Secondo: il lavoro esiste ma manca un prerequisito, come l’accesso, la merce o la consegna di una fase precedente. Qui serve una data affidabile o un lavoro sostitutivo pronto, non semplicemente più preventivi. Terzo: in azienda c’è domanda, ma manca la competenza o il mezzo necessario nel giorno in questione. Questo è un vincolo di capacità specifica; l’azienda può avere ore vuote e, nello stesso giorno, quella specializzazione sovraccarica.</p>\n<p>Le ore già consumate in un cantiere che procede lentamente meritano una riga diversa. Se una squadra impiega dieci ore in più del previsto per la quantità completata, non puoi considerare quelle ore libere in retrospettiva. Puoi misurare lo <a href=\"/risorse/scostamento-ore-manodopera-commessa\">scostamento delle ore di manodopera</a> e verificare quanto dipende da logistica, produttività, varianti o stime sbagliate. Separare le ore scelte male dalle ore mai utilizzate consente di non proporre lo stesso intervento ai due responsabili.</p>\n<h2>Accettare un lavoro per riempire il vuoto: il controllo da fare</h2>\n<p>Supponi che un lavoro breve e già pronto occupi 60 ore, tutte in una settimana in cui la squadra sarebbe davvero libera. Nell’esempio il prezzo è €5.400; materiali, trasporto e altri costi aggiuntivi ammontano a €3.600. La differenza è €1.800 prima di altri costi e rischi non ancora stimati. Ai fini della vista a tasso fisso, 60 ore attribuiscono al lavoro €1.200 di struttura; se tutto il resto rimane uguale, la quota inutilizzata scende da €3.600 a €2.400. Il costo fisso complessivo rimane comunque €18.000: non sommare la riduzione contabile della quota inutilizzata ai €1.800 come se fossero due incassi.</p>\n<p>Prima di decidere, verifica che il confronto includa anche ore aggiuntive, trasferte, garanzie e incassi. Se per rispettare il lavoro breve devi rinviare un lavoro più remunerativo o pagare uno straordinario su una squadra già piena, non stai usando ore vuote senza conseguenze. Se richiede un acquisto subito e il cliente pagherà dopo, il contributo atteso e la disponibilità di denaro sono due questioni diverse. L’esempio non è un prezzo consigliato: dimostra che la base per decidere su un’opportunità singola non è identica alla base per controllare un mese.</p>\n<p>Ripeti il test con due alternative realistiche invece di assumere che ogni ora vuota valga automaticamente €20 di ricavo recuperabile. Nel primo scenario, le 60 ore rimangono libere e diventano disponibili per manutenzione o preparazione già utile. Nel secondo prendono il lavoro breve alle condizioni verificate. Se dovrai scegliere tra commesse concorrenti, confronta ciò che apportano rispetto alle ore della risorsa scarsa, non soltanto il fatturato totale. Le alternative aiutano anche a evitare un precedente commerciale: una condizione eccezionale può non reggere in un mese normale.</p>\n<h2>Il foglio da rifare ogni mese</h2>\n<p>Usa quattro schede o sezioni: capacità, ore consuntive, costi e riconciliazione. Nella prima fissa la squadra, il periodo, l’unità e le esclusioni prima di conoscere il risultato. Nella seconda conserva il riferimento ai rapportini e separa ore attribuite a lavori, compiti interni aggiunti fuori piano e disponibilità non usata. Nella terza annota le voci incluse e il perimetro di budget. Nella quarta controlla che i totali tornino sia per le ore sia per gli euro. Bastano poche colonne se ognuna ha una definizione stabile.</p>\n<p>Inizia dai mesi per cui riesci a ricostruire il dato: previsioni salvate, calendario della squadra e rapportini approvati. Se le ore non tornano, metti la differenza in «da ricostruire» invece di chiamarla inattività. Una registrazione in ritardo può cambiare il numero. Chiudi le partite con una data di aggiornamento e lascia una nota quando hai modificato una classificazione. Se il mese presenta più ore usate delle ore di riferimento, non chiamare il risultato «ore vuote negative»: metti in evidenza il superamento e verificane l’origine, per esempio turni aggiunti o una capacità inizialmente sottostimata.</p>\n<p>Porta alla riunione due numeri e un’azione: ore inutilizzate verificabili, costo non assorbito al riferimento stabilito e il prossimo intervento per la causa principale. Il mese successivo controlla se quell’intervento è stato possibile. Ad esempio, se la causa era una fornitura tardiva, misura quante partenze sono state confermate con materiale e accesso disponibili prima di impegnare la squadra. Se invece è cambiato il numero di persone o di turni, documenta il nuovo perimetro prima di confrontare le ore assolute.</p>\n<p>La domanda finale non è «come faccio a caricare più costi ai cantieri?». È «quanta parte della capacità avevo davvero, che cosa ne ho fatto, e quale decisione può cambiare il risultato?». La guida ai <a href=\"/risorse/costi-di-struttura-impresa-edile\">costi di struttura dell’impresa edile</a> è il passo successivo se non hai ancora censito le voci. Il <a href=\"/strumenti/calcolo-margine-commessa\">calcolatore del margine di commessa</a> aiuta invece a verificare l’effetto della quota scelta sul singolo lavoro. Mantieni i due controlli collegati, ma non intercambiabili.</p>";
const faq = [
  {
    "q": "Il costo delle ore vuote coincide con la paga delle ore ferme?",
    "a": "No. In questa guida misura una quota di struttura a un tasso di riferimento; la paga e gli oneri si analizzano a parte, evitando doppi conteggi."
  },
  {
    "q": "Le ore di formazione sono ore vuote?",
    "a": "Non se erano pianificate e sono già state sottratte dalla capacità utilizzabile secondo il metodo scelto. Registra le attività non pianificate a parte."
  },
  {
    "q": "Devo alzare il listino se le ore di commessa scendono?",
    "a": "Non per un solo mese. Verifica prima se il calo è stabile e se la causa è domanda, organizzazione o una capacità non disponibile come previsto."
  },
  {
    "q": "Posso confrontare due squadre con lo stesso tasso?",
    "a": "Solo se il gruppo dei costi e l’unità usata sono rappresentativi per entrambe. In caso contrario è meglio calcolare bacini di capacità e costi separati."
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

export default function OreVuotePage() {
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
