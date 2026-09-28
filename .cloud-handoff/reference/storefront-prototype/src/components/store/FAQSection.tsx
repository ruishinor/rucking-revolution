import { ChevronDown } from "lucide-react";
import { ProductFAQ } from "../../data/storeProducts";

interface FAQSectionProps {
  items?: ProductFAQ[];
}

export default function FAQSection({ items = [] }: FAQSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-stone-200 pt-8">
      <h2 className="text-2xl font-semibold text-stone-950">Questions</h2>
      <div className="mt-4 divide-y divide-stone-200 rounded-md border border-stone-200 bg-white">
        {items.map((item) => (
          <details key={item.question} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-left text-base font-semibold text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-stone-950">
              {item.question}
              <ChevronDown
                className="h-4 w-4 shrink-0 text-stone-500 transition group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-4 pb-4 text-sm leading-6 text-stone-700">{item.answer}</div>
          </details>
        ))}
      </div>
    </section>
  );
}
