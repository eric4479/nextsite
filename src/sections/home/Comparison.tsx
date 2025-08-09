import { Section } from '@/components/ui/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';

const features = [
  { label: 'Free 3D Design Tool', us: true, others: false },
  { label: 'Hurricane Engineering Included', us: true, others: 'varies' },
  { label: 'Same-Day Quotes', us: true, others: false },
  { label: '20+ Years Experience', us: true, others: true },
  { label: 'Licensed & Insured', us: true, others: 'varies' },
  { label: 'Custom Sizes Available', us: true, others: true },
  { label: 'Permit Assistance', us: true, others: 'limited' },
  { label: 'Foundation Plans Included', us: true, others: 'add-on' },
];

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary-600 text-white text-xs font-semibold">✓</span>;
  if (value === false) return <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-200 dark:bg-slate-700 text-slate-500 text-xs font-semibold">✕</span>;
  return <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">{value}</span>;
}

export function Comparison() {
  return (
    <Section id="comparison" bg="subtle">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Why Choose" centered sub="See how we compare to typical steel building contractors in Florida.">Feature Comparison</SectionHeading>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full text-sm border-separate border-spacing-y-2">
            <thead>
              <tr className="text-left text-[11px] uppercase tracking-wide text-slate-500 dark:text-slate-400">
                <th className="py-2 pr-4 font-medium">Feature</th>
                <th className="py-2 pr-4 font-medium text-primary-700 dark:text-primary-300">Mission</th>
                <th className="py-2 font-medium">Others</th>
              </tr>
            </thead>
            <tbody>
              {features.map(f => (
                <tr key={f.label} className="bg-white dark:bg-slate-900 shadow-sm rounded-md">
                  <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-100 whitespace-nowrap">{f.label}</td>
                  <td className="py-3 px-4"><Cell value={f.us} /></td>
                  <td className="py-3 px-4"><Cell value={f.others} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Section>
  );
}
