import { ArrowRight, BookOpen, CalendarDays, FileText, Map, Smartphone, UsersRound } from "lucide-react";
import type { MouseEvent } from "react";
import { StoreProduct } from "../../data/storeProducts";
import PriceBlock from "./PriceBlock";

interface ProductCardProps {
  product: StoreProduct;
  onNavigate: (slug: string) => void;
}

const categoryIcons = {
  "Beginner Guides": BookOpen,
  "Training Plans": CalendarDays,
  "Outdoor Skills": Map,
  "Field Notes": FileText,
  "Digital Tools": Smartphone,
  "Community Resources": UsersRound,
};

export default function ProductCard({ product, onNavigate }: ProductCardProps) {
  const Icon = categoryIcons[product.category] ?? FileText;
  const firstOutcome = product.outcomes?.[0];

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    onNavigate(product.slug);
  };

  return (
    <article className="flex h-full flex-col rounded-md border border-stone-200 bg-white shadow-sm transition hover:border-emerald-700/40 hover:shadow-md">
      {product.coverImage ? (
        <img
          src={product.coverImage}
          alt={`${product.title} cover`}
          className="h-40 w-full rounded-t-md object-cover"
          loading="lazy"
        />
      ) : (
        <div className="flex h-40 flex-col justify-between rounded-t-md border-b border-stone-200 bg-[#f2efe6] p-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
              {product.category}
            </span>
            <Icon className="h-5 w-5 text-stone-600" aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm text-stone-600">{product.format ?? "Digital resource"}</p>
            <p className="mt-2 max-w-[18rem] text-xl font-semibold leading-tight text-stone-950">
              {product.title}
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-5">
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-800">
            {product.category}
          </p>
          <h2 className="mt-2 text-xl font-semibold leading-snug text-stone-950">{product.title}</h2>
          {product.shortDescription ? (
            <p className="mt-3 text-sm leading-6 text-stone-700">{product.shortDescription}</p>
          ) : null}
          {firstOutcome ? (
            <p className="mt-4 border-l-2 border-emerald-800 pl-3 text-sm leading-6 text-stone-600">
              {firstOutcome}
            </p>
          ) : null}
        </div>

        <div className="mt-6 border-t border-stone-200 pt-4">
          <div className="flex items-center justify-between gap-4">
            <PriceBlock product={product} />
            <a
              href={`/store/${product.slug}`}
              onClick={handleClick}
              className="inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-300 px-3 text-sm font-semibold text-stone-950 transition hover:border-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
            >
              {product.status === "coming-soon" ? "Read more" : "View guide"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
