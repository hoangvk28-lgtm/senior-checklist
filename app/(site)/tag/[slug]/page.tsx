import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { RichContent } from "@/components/ui/RichContent";
import { legacyTags } from "@/data/legacy-tags";
import { buildMetadata, SITE_URL } from "@/lib/seo";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return Object.keys(legacyTags).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = legacyTags[slug];
  if (!t) return {};
  return buildMetadata({ title: t.metaTitle, description: t.metaDescription, path: `/tag/${slug}` });
}

export default async function TagPage({ params }: Props) {
  const { slug } = await params;
  const t = legacyTags[slug];
  if (!t) notFound();
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: t.title, item: `${SITE_URL}/tag/${slug}` },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-brand text-ink-inverse">
        <Container className="py-10 sm:py-14">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/50 mb-6" aria-label="Breadcrumb">
            <Link prefetch={false} href="/" className="!text-white/70 hover:!text-white">Home</Link><span>/</span>
            <span className="text-white/80">{t.title}</span>
          </nav>
          <h1 className="text-white text-3xl sm:text-5xl leading-[1.08] tracking-tight mb-4">{t.title}</h1>
          <p className="text-lg text-white/70 max-w-2xl">{t.metaDescription}</p>
        </Container>
      </section>
      <Container className="py-10">
        <article className="mf-article max-w-3xl">
          <RichContent html={t.html} />
        </article>
      </Container>
    </>
  );
}
