import { categories } from "@/content/categories";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";

export function Solutions() {
  return (
    <Section id="solutions" bg="alt">
      <Container>
        <SectionHeading centered eyebrow="Our Metal Building Solutions" sub="A range of customizable metal structures built for Florida conditions.">Our Metal Building Solutions</SectionHeading>
        <ul className="mt-12 grid gap-8 md:grid-cols-4">
          {categories.map(cat => (
            <li key={cat.slug} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 flex flex-col">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{cat.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 flex-1">{cat.description}</p>
              <Link href={`/${cat.slug}`} className="mt-4 inline-block text-sm font-semibold text-primary-600 hover:underline">Learn More →</Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/products" className="text-sm font-semibold text-primary-600 hover:underline">View All Building Options →</Link>
        </div>
      </Container>
    </Section>
  );
}
