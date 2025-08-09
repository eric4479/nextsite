import { testimonials } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Testimonials() {
  return (
    <Section id="testimonials">
      <Container>
        <SectionHeading centered eyebrow="What Our Customers Say" sub="Real feedback from Florida customers who chose Mission Metal Buildings.">What Our Customers Say</SectionHeading>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {testimonials.map(t => (
            <li key={t.id} className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm flex flex-col">
              <p className="text-sm text-slate-700 dark:text-slate-300 flex-1">“{t.quote}”</p>
              <p className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-100">{t.author}</p>
              {t.location && <p className="text-xs text-slate-500 dark:text-slate-400">{t.location}</p>}
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
