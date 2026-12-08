import { PriorityReading } from "./PriorityReading";
import { articleAnswers } from "@/lib/answers";
import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { JsonLd, articleSchema, breadcrumbSchema, faqSchema, howToSchema } from "./JsonLd";
import { CtaBand } from "./ui";
import { AdEic } from "./AdEic";
import { AuthorBox } from "./AuthorBox";
import { EicForm } from "./EicForm";
import { articles, type Article } from "@/lib/articles";

// Articoli correlati: stessa categoria prima, poi gli altri, i più recenti in testa.
// Deterministico (niente random) → i 7 articoli nuovi (più recenti) ricevono link interni ovunque.
function relatedArticles(current: Article, n = 3): Article[] {
  const others = articles.filter((a) => a.slug !== current.slug);
  const byDateDesc = (a: Article, b: Article) => (a.date < b.date ? 1 : -1);
  const sameCat = others.filter((a) => a.category === current.category).sort(byDateDesc);
  const rest = others.filter((a) => a.category !== current.category).sort(byDateDesc);
  return [...sameCat, ...rest].slice(0, n);
}

export function ArticleShell({
  article,
  faq,
  howTo,
  children,
  beforeBody,
}: {
  article: Article;
  faq?: { q: string; a: string }[];
  /** Guide procedurali: emette anche lo schema HowTo. */
  howTo?: { name: string; steps: { name: string; text: string }[] };
  children: React.ReactNode;
  beforeBody?: React.ReactNode;
}) {
  const url = `${site.domain}/risorse/${article.slug}`;
  const related = relatedArticles(article);
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: article.h1 ?? article.title,
            description: article.description,
            url,
            datePublished: article.date,
            dateModified: article.updated ?? article.date,
            image: article.cover ? `${site.domain}${article.cover}` : undefined,
          }),
          breadcrumbSchema([
            { name: "Home", url: site.domain },
            { name: "Risorse", url: `${site.domain}/risorse` },
            { name: article.title, url },
          ]),
          ...(faq ? [faqSchema(faq)] : []),
          ...(howTo
            ? [howToSchema({ name: howTo.name, description: article.description, url, steps: howTo.steps })]
            : []),
        ]}
      />

      <article className="container-nie max-w-3xl py-16 sm:py-20">
        <nav className="mb-6 text-sm text-muted" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/risorse" className="hover:text-brand-600">Risorse</Link>
        </nav>

        <span className="eyebrow">{article.category}</span>
        <h1 className="mt-4 text-[2.2rem] sm:text-[3rem] font-extrabold leading-[1.05]">
          {article.h1 ?? article.title}
        </h1>
        <p className="mt-5 text-lg text-muted">{article.excerpt}</p>
        <p className="mt-4 text-sm text-muted">
          di{" "}
          <Link href="/chi-sono" rel="author" className="font-semibold text-navy-900 hover:text-brand-600">
            {site.author}
          </Link>{" "}
          ·{" "}
          {article.readingTime} di lettura · aggiornato il{" "}
          {new Date(article.updated ?? article.date).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        {/* Aggiungi ai preferiti su Google: link diretto, senza script di Google */}
        <div className="gpref-wrap">
          <a
            className="gpref"
            href="https://www.google.com/preferences/favorites?q=numerinedilizia.com"
            target="_blank"
            rel="noopener"
            aria-label="Aggiungi Numeri in Edilizia ai preferiti su Google"
          >
            <svg viewBox="0 0 48 48" width="18" height="18" aria-hidden="true" focusable="false">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
            </svg>
            <span>Aggiungi ai preferiti su Google</span>
          </a>
        </div>

        {article.cover && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-line">
            <Image
              src={article.cover}
              alt={article.coverAlt ?? article.h1 ?? article.title}
              width={1200}
              height={630}
              sizes="(min-width: 768px) 768px, 100vw"
              priority
              className="h-auto w-full"
            />
            {article.coverCaption && <p className="px-4 py-3 text-xs leading-relaxed text-muted">{article.coverCaption}</p>}
          </div>
        )}

        {articleAnswers[article.slug] && <section className="mt-8 rounded-2xl border border-line bg-bg-soft p-6" aria-label="Risposta in breve"><h2 className="text-lg font-bold text-navy-900">In breve</h2><p className="mt-3 leading-relaxed text-muted">{articleAnswers[article.slug]}</p></section>}
        {beforeBody}
        <div data-editorial-body className="prose-nie mt-10">{children}</div>

        <PriorityReading current={`/risorse/${article.slug}`} />

        {/* Spot EdiliziaInCloud — fine lettura, alta intenzione */}
        <AdEic className="mt-12" desktop="leaderboard" mobile="box" />

        {faq && (
          <section className="mt-14 border-t border-line pt-10">
            <h2 className="text-2xl font-bold text-navy-900">Domande frequenti</h2>
            <div className="mt-6 divide-y divide-line border-t border-line">
              {faq.map((it) => (
                <details key={it.q} className="group py-4">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display font-semibold text-navy-900 list-none">
                    {it.q}
                    <span className="text-brand-600 text-2xl leading-none group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="mt-2 text-muted leading-relaxed">{it.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Author box — segnale visibile dell'entità autore (vedi AuthorBox) */}
        <AuthorBox className="mt-14" />

        {/* Form richiesta analisi gratuita */}
        <section className="mt-14 rounded-2xl border border-line bg-bg-soft p-6 sm:p-8">
          <h2 className="text-center text-2xl font-bold text-navy-900">Richiedi la tua analisi gratuita</h2>
          <p className="mt-2 text-center text-muted">
            30 minuti sui numeri della tua impresa edile, senza impegno.
          </p>
          <div className="mt-6">
            <EicForm title="Richiedi la tua analisi gratuita" />
          </div>
        </section>
      </article>

      {related.length > 0 && (
        <section className="container-nie max-w-5xl pb-4">
          <h2 className="text-2xl font-bold text-navy-900">Continua a leggere</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                href={`/risorse/${a.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white card-hover"
              >
                <div className="aspect-[1200/630] overflow-hidden border-b border-line bg-navy-900">
                  {a.cover && (
                    <Image
                      src={a.cover}
                      alt={a.title}
                      width={1200}
                      height={630}
                      sizes="(min-width: 640px) 300px, 100vw"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold text-brand-600">{a.category}</span>
                  <h3 className="mt-2 font-bold leading-snug text-navy-900 group-hover:text-brand-700">{a.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
      <div className="h-20" />
    </>
  );
}
