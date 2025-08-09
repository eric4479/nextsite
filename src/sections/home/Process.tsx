import { processSteps } from "@/content/process";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Process() {
  return (
    <Section id="process" bg="subtle">
      <Container>
        <SectionHeading centered eyebrow="Our Simple Process" sub="We handle every step so you have peace of mind.">Our Simple Process</SectionHeading>
        <ol className="mt-12 grid gap-8 md:grid-cols-4">
          {processSteps.map(step => (
            <li key={step.order} className="relative rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-sm">
              <span className="absolute -top-4 left-6 h-8 w-8 rounded-full bg-primary-600 text-white flex items-center justify-center text-sm font-semibold shadow">{step.order}</span>
              <h3 className="mt-4 font-semibold text-slate-900 dark:text-slate-100">{step.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
