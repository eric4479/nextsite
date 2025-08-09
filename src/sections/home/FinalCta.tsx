import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

export function FinalCta() {
  return (
    <Section id="get-quote" bg="subtle">
      <Container className="text-center">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">Get Your Free Quote Today</h2>
        <p className="mt-4 text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">Ready to build your custom metal structure? Request a free quote or explore the 3D designer to visualize your building.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" className="rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-primary-500 transition">Get Free Quote</a>
          <a href="https://design.missionmb.com/" className="rounded-md bg-slate-900 text-white px-6 py-3 text-sm font-semibold hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition">🎨 3D Designer</a>
          <a href="tel:+13219775059" className="text-sm font-semibold underline underline-offset-4 decoration-primary-400/60 hover:decoration-primary-300">(321) 977-5059</a>
        </div>
      </Container>
    </Section>
  );
}
