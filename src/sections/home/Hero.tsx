import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 text-white">
      <Container className="py-28 sm:py-36">
        <div className="max-w-3xl">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">Premium Metal Buildings Throughout Florida</h1>
          <p className="mt-6 text-lg text-slate-200">Custom steel structures engineered for Florida climates. Durable, code-compliant, professionally installed.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" className="rounded-md bg-primary-600 px-6 py-3 text-sm font-semibold text-white shadow hover:bg-primary-500 transition">Get Free Quote</a>
            <a href="https://design.missionmb.com/" className="rounded-md bg-white/10 ring-1 ring-inset ring-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/20 transition">🎨 Try 3D Designer</a>
            <a href="tel:+13219775059" className="text-sm font-semibold underline underline-offset-4 decoration-primary-400/60 hover:decoration-primary-300">(321) 977-5059</a>
          </div>
        </div>
      </Container>
    </div>
  );
}
