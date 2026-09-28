import { formatPrice, StoreProduct } from "../../data/storeProducts";

interface PriceBlockProps {
  product: StoreProduct;
  className?: string;
}

export default function PriceBlock({ product, className = "" }: PriceBlockProps) {
  if (product.status === "coming-soon") {
    return (
      <div className={`flex flex-col gap-1 ${className}`}>
        <span className="text-lg font-semibold text-stone-500">{formatPrice(product)}</span>
        <span className="text-xs font-medium text-stone-500">Coming soon</span>
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-baseline gap-2 ${className}`}>
      <span className="text-xl font-semibold text-stone-950">{formatPrice(product)}</span>
      {product.compareAtPrice && product.compareAtPrice > product.price ? (
        <span className="text-sm text-stone-500 line-through">
          {formatPrice({ price: product.compareAtPrice, currency: product.currency })}
        </span>
      ) : null}
    </div>
  );
}
