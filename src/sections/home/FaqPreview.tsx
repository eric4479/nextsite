import { faqs } from "@/content/faqs";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FaqPreview() {
  return (
    <Section id="faq">
      <Container>
        <SectionHeading centered eyebrow="FAQ" sub="Find answers to common questions about our metal buildings and services.">Frequently Asked Questions</SectionHeading>
        <div className="mt-12">
          <Accordion items={faqs.slice(0,6).map(f => ({ id: f.id, question: f.question, answer: f.answer }))} />
          <div className="mt-6 text-center">
            <a href="/faq" className="text-sm font-semibold text-primary-600 hover:underline">View All FAQs →</a>
          </div>
        </div>
      </Container>
    </Section>
  );
}
