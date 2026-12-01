import { Plus } from "lucide-react";

/** Accessible FAQ built on native <details> — zero client JavaScript. */
export default function FaqList({ faqs }) {
  return (
    <div className="border-t border-line">
      {faqs.map((faq) => (
        <details key={faq.q} className="group border-b border-line">
          <summary className="flex items-start justify-between gap-6 py-6 text-left">
            <h3 className="heading-sm max-w-2xl transition-colors group-hover:text-accent">{faq.q}</h3>
            <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-line-strong transition-colors group-open:border-ink group-open:bg-ink group-open:text-paper">
              <Plus aria-hidden="true" className="faq-icon size-4 transition-transform duration-500 ease-out-expo" />
            </span>
          </summary>
          <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-ink-soft">{faq.a}</p>
        </details>
      ))}
    </div>
  );
}
