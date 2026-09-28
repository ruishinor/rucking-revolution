import { ArrowUpRight, Clock, Download } from "lucide-react";
import { StoreProduct } from "../../data/storeProducts";

interface StoreCTAProps {
  product: StoreProduct;
  className?: string;
  size?: "md" | "lg";
}

export default function StoreCTA({ product, className = "", size = "md" }: StoreCTAProps) {
  const sizeClass = size === "lg" ? "min-h-12 px-5 text-base" : "min-h-11 px-4 text-sm";
  const baseClass = `inline-flex w-full items-center justify-center gap-2 rounded-md border font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${sizeClass} ${className}`;

  if (product.status === "hidden") {
    return null;
  }

  if (product.status === "coming-soon") {
    return (
      <div className="space-y-2">
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`${baseClass} cursor-not-allowed border-stone-300 bg-stone-100 text-stone-500`}
        >
          <Clock className="h-4 w-4" />
          Coming soon
        </button>
        <p className="text-sm leading-relaxed text-stone-600">
          This resource is listed for planning, but access is not open yet.
        </p>
      </div>
    );
  }

  if (!product.checkoutUrl) {
    return (
      <div className="rounded-md border border-stone-200 bg-stone-50 p-3 text-sm text-stone-600">
        Checkout is not connected for this resource yet.
      </div>
    );
  }

  const label = product.price === 0 ? "Download resource" : "Get this resource";
  const Icon = product.price === 0 ? Download : ArrowUpRight;

  return (
    <div className="space-y-2">
      <a
        href={product.checkoutUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClass} border-stone-950 bg-stone-950 text-white hover:bg-stone-800 focus-visible:ring-stone-950`}
      >
        {label}
        <Icon className="h-4 w-4" />
      </a>
      <p className="text-sm leading-relaxed text-stone-600">
        Opens an external checkout or download link. Rucking Revolution does not process card
        details on this site in v1.
      </p>
    </div>
  );
}
