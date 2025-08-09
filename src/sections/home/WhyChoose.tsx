import { coreFeatures } from "@/content/features";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function WhyChoose() {
  return (
    <Section id="why-choose">
      <Container>
        <SectionHeading centered eyebrow="Why Choose" sub="Our buildings are designed specifically for Florida's unique climate and built to last.">
          Why Choose Mission Metal Buildings
        </SectionHeading>
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {coreFeatures.map(f => (
            <li key={f.title} className="rounded-xl border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900 shadow-sm">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{f.description}</p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
