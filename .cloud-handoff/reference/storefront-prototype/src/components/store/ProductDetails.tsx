import { Check, Info } from "lucide-react";
import { StoreProduct } from "../../data/storeProducts";
import FAQSection from "./FAQSection";

interface ProductDetailsProps {
  product: StoreProduct;
}

function Checklist({ title, items = [] }: { title: string; items?: string[] }) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold text-stone-950">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-stone-700">
            <Check className="mt-1 h-4 w-4 shrink-0 text-emerald-800" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProductDetails({ product }: ProductDetailsProps) {
  return (
    <div className="space-y-10">
      <section className="grid gap-4 rounded-md border border-stone-200 bg-[#fbfaf6] p-5 sm:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Format</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">
            {product.format ?? "Digital resource"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Delivery</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">
            {product.deliveryMethod ?? "External checkout or access link"}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-stone-500">Updated</p>
          <p className="mt-1 text-sm font-semibold text-stone-950">
            {product.updatedAt ?? "Update date not listed"}
          </p>
        </div>
      </section>

      <div className="grid gap-10 md:grid-cols-2">
        <Checklist title="What is included" items={product.included} />
        <Checklist title="What this helps you do" items={product.outcomes} />
      </div>

      <FAQSection items={product.faq} />

      <aside className="flex gap-3 rounded-md border border-stone-200 bg-white p-4 text-sm leading-6 text-stone-700">
        <Info className="mt-1 h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
        <p>
          Payments and downloads use external checkout or access links in v1. This site does not
          store card details, create customer accounts, or run subscription billing.
        </p>
      </aside>
    </div>
  );
}
