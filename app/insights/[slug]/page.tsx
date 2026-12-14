import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/layout/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/Button";
import { articles, getArticle } from "@/content/insights";
import { getService } from "@/content/services";
import { buildMetadata } from "@/lib/metadata";
import { articleSchema } from "@/lib/structured-data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.description, path: `/insights/${a.slug}`, type: "article", publishedTime: a.published });
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const service = article.relatedService ? getService(article.relatedService) : undefined;
  const other = articles.filter((a) => a.slug !== article.slug);

  return (
    <>
      <JsonLd data={articleSchema(article)} />
      <article>
        <PageHero
          crumbs={[
            { name: "Insights", path: "/insights" },
            { name: article.title, path: `/insights/${article.slug}` },
          ]}
          label={`${article.category} · ${article.readingTime}`}
          title={article.title}
          className="[&_h1]:text-[clamp(2.6rem,6.4vw,6.2rem)] [&_h1]:max-w-[18ch]"
          intro={
            <p>
              {article.description}
              <span className="mt-4 block text-sm font-semibold text-muted">
                Published <time dateTime={article.published}>{fmt(article.published)}</time> by The Content Canvas
              </span>
            </p>
          }
        />
        <div className="gutter pb-24 md:pb-32">
          <div className="mx-auto max-w-[42rem] text-[1.15rem] leading-[1.75] text-charcoal/90">
            {article.body.map((b, i) => {
              switch (b.type) {
                case "h2":
                  return (
                    <h2 key={i} className="display mt-14 text-[clamp(2rem,3.4vw,2.8rem)] leading-none text-charcoal">
                      {b.text}
                    </h2>
                  );
                case "p":
                  return (
                    <p key={i} className="mt-6">
                      {b.text}
                    </p>
                  );
                case "ul":
                  return (
                    <ul key={i} className="mt-6 space-y-3">
                      {b.items.map((it) => (
                        <li key={it} className="flex gap-3">
                          <span aria-hidden="true" className="mt-3 size-2 shrink-0 rounded-full bg-terracotta" />
                          {it}
                        </li>
                      ))}
                    </ul>
                  );
                case "quote":
                  return (
                    <blockquote key={i} className="relative my-12 -rotate-1 bg-mustard p-8 font-serif text-[1.8rem] font-medium leading-[1.2] text-charcoal lift">
                      <p>{b.text}</p>
                    </blockquote>
                  );
              }
            })}

            {service && (
              <aside className="mt-16 border-t-2 border-charcoal pt-8">
                <p className="eyebrow text-brick">Want help with this?</p>
                <p className="mt-3 font-serif text-2xl font-medium">
                  This is the kind of thing we do every day in{" "}
                  <Link href={`/services/${service.slug}`} className="underline decoration-mustard decoration-4 underline-offset-4">
                    {service.title.toLowerCase()}
                  </Link>
                  .
                </p>
                <div className="mt-6">
                  <Button href="/contact">Start a project</Button>
                </div>
              </aside>
            )}

            {other.length > 0 && (
              <nav aria-label="More insights" className="mt-16">
                <p className="eyebrow text-muted">Keep reading</p>
                <ul className="mt-4 space-y-3">
                  {other.map((o) => (
                    <li key={o.slug}>
                      <Link href={`/insights/${o.slug}`} className="display text-2xl hover:text-brick">
                        {o.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      </article>
      <FinalCTA />
    </>
  );
}
