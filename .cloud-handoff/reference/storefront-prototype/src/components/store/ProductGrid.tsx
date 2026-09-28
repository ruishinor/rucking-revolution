import { FileText } from "lucide-react";
import { StoreProduct } from "../../data/storeProducts";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: StoreProduct[];
  onNavigate: (slug: string) => void;
}

export default function ProductGrid({ products, onNavigate }: ProductGridProps) {
  const sortedProducts = products
    .filter((product) => product.status !== "hidden")
    .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

  if (sortedProducts.length === 0) {
    return (
      <div className="mx-auto max-w-lg rounded-md border border-dashed border-stone-300 bg-white p-8 text-center">
        <FileText className="mx-auto h-9 w-9 text-stone-500" aria-hidden="true" />
        <h3 className="mt-4 text-lg font-semibold text-stone-950">No public resources yet</h3>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Visible guides and tools will appear here when they are ready to share.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {sortedProducts.map((product) => (
        <ProductCard key={product.id} product={product} onNavigate={onNavigate} />
      ))}
    </div>
  );
}
