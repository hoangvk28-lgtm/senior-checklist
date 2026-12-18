import { FURTHER_READING } from "@/data/further-reading";

// Editor-picked outside reading for a guide, keyed by slug. Plain external
// link, opened in a new tab. Renders nothing when the slug has no entry.
export function FurtherReading({ slug }: { slug: string }) {
  const item = FURTHER_READING[slug];
  if (!item) return null;
  return (
    <section aria-label="Further reading" className="my-8 rounded-xl border border-black/10 p-5">
      <h2 className="text-lg font-bold mb-2">Further Reading</h2>
      <p className="text-sm leading-relaxed">
        {item.before}
        <a href={item.href} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2">
          {item.anchor}
        </a>
        {item.after}
      </p>
    </section>
  );
}
