export interface AccordionItem { id: string; question: string; answer: string; }
interface AccordionProps { items: AccordionItem[]; }

export function Accordion({ items }: AccordionProps) {
  return (
    <div className="border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden">
      {items.map(item => (
        <details key={item.id} className="group [&_summary::-webkit-details-marker]:hidden">
          <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4 text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800">
            <span>{item.question}</span>
            <svg
              className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 8l4 4 4-4" />
            </svg>
          </summary>
          <div className="px-5 pb-5 pt-0 text-sm text-slate-600 dark:text-slate-300">{item.answer}</div>
        </details>
      ))}
    </div>
  );
}
