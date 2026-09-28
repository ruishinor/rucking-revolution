import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import {
  getProductBySlug,
  getVisibleProducts,
  StoreProduct,
} from "../../data/storeProducts";
import PriceBlock from "./PriceBlock";
import ProductDetails from "./ProductDetails";
import ProductGrid from "./ProductGrid";
import ProductHero from "./ProductHero";
import StoreCTA from "./StoreCTA";

function getSlugFromPath(pathname: string): string | null {
  const normalizedPath = pathname.replace(/\/+$/, "");
  if (!normalizedPath || normalizedPath === "/" || normalizedPath === "/store") {
    return null;
  }

  const match = normalizedPath.match(/^\/store\/([^/]+)$/);
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

function updateMeta(title: string, description: string, image?: string) {
  document.title = title;

  const setMeta = (attribute: "name" | "property", key: string, content: string) => {
    let element = document.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
      element = document.createElement("meta");
      element.setAttribute(attribute, key);
      document.head.appendChild(element);
    }
    element.setAttribute("content", content);
  };

  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  if (image) {
    setMeta("property", "og:image", image);
  }
}

function ResourceCover({ product }: { product: StoreProduct }) {
  if (product.coverImage) {
    return (
      <img
        src={product.coverImage}
        alt={`${product.title} cover`}
        className="aspect-[4/3] w-full rounded-md object-cover"
      />
    );
  }

  return (
    <div className="flex aspect-[4/3] flex-col justify-between rounded-md border border-stone-300 bg-[#f2efe6] p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
          {product.category}
        </span>
        <BookOpen className="h-6 w-6 text-stone-600" aria-hidden="true" />
      </div>
      <div>
        <p className="text-sm text-stone-600">{product.format ?? "Digital resource"}</p>
        <h2 className="mt-3 max-w-lg text-3xl font-semibold leading-tight text-stone-950">
          {product.title}
        </h2>
      </div>
      <p className="text-sm text-stone-600">Rucking Revolution</p>
    </div>
  );
}

export default function StoreFront() {
  const [pathname, setPathname] = useState(window.location.pathname);
  const currentSlug = getSlugFromPath(pathname);
  const product = currentSlug ? getProductBySlug(currentSlug) : undefined;
  const products = useMemo(() => getVisibleProducts(), []);
  const categories = useMemo(
    () => Array.from(new Set(products.map((item) => item.category))),
    [products],
  );

  const navigateTo = (path: string) => {
    window.history.pushState(null, "", path);
    setPathname(window.location.pathname);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (currentSlug && product) {
      updateMeta(
        `${product.title} | Rucking Revolution`,
        product.shortDescription ?? "A practical Rucking Revolution resource.",
        product.coverImage,
      );
      return;
    }

    if (currentSlug && !product) {
      updateMeta(
        "Resource not found | Rucking Revolution",
        "The requested Rucking Revolution resource is not publicly available.",
      );
      return;
    }

    updateMeta(
      "Resources and Guides | Rucking Revolution",
      "Civilian-first rucking guides, training plans, outdoor skills, digital tools, and community resources.",
    );
  }, [currentSlug, product]);

  return (
    <div className="min-h-screen bg-[#fbfaf6] text-stone-950">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="/store"
            onClick={(event) => {
              event.preventDefault();
              navigateTo("/store");
            }}
            className="flex items-center gap-3 rounded-sm text-base font-semibold text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-4"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-emerald-800 text-white">
              <BookOpen className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>Rucking Revolution</span>
          </a>
          <nav aria-label="Store navigation" className="flex items-center gap-4 text-sm">
            <a
              href="/store"
              onClick={(event) => {
                event.preventDefault();
                navigateTo("/store");
              }}
              className="font-medium text-stone-700 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-4"
            >
              Resources
            </a>
            <a
              href="https://ruckingrevolution.org"
              className="hidden items-center gap-1 font-medium text-stone-700 hover:text-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-4 sm:inline-flex"
            >
              Main site
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        {currentSlug ? (
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <button
              type="button"
              onClick={() => navigateTo("/store")}
              className="mb-8 inline-flex min-h-10 items-center gap-2 rounded-md border border-stone-300 bg-white px-3 text-sm font-semibold text-stone-900 transition hover:border-stone-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to resources
            </button>

            {product ? (
              <div className="space-y-12">
                <section className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
                  <ResourceCover product={product} />

                  <div>
                    <p className="text-sm font-semibold uppercase tracking-wide text-emerald-800">
                      {product.category}
                    </p>
                    <h1 className="mt-3 text-4xl font-semibold leading-tight text-stone-950 sm:text-5xl">
                      {product.title}
                    </h1>
                    {product.subtitle ? (
                      <p className="mt-4 text-xl leading-8 text-stone-700">{product.subtitle}</p>
                    ) : null}
                    {product.description ? (
                      <p className="mt-6 text-base leading-8 text-stone-700">
                        {product.description}
                      </p>
                    ) : null}

                    <div className="mt-8 rounded-md border border-stone-200 bg-white p-5">
                      <div className="mb-4 flex items-center justify-between gap-4 border-b border-stone-200 pb-4">
                        <span className="text-sm font-semibold text-stone-600">Access</span>
                        <PriceBlock product={product} />
                      </div>
                      <StoreCTA product={product} size="lg" />
                    </div>
                  </div>
                </section>

                <ProductDetails product={product} />
              </div>
            ) : (
              <section className="mx-auto max-w-xl rounded-md border border-stone-200 bg-white p-8 text-center">
                <h1 className="text-3xl font-semibold text-stone-950">Resource not found</h1>
                <p className="mt-4 text-base leading-7 text-stone-700">
                  This guide is not public, has moved, or the link is incorrect.
                </p>
                <button
                  type="button"
                  onClick={() => navigateTo("/store")}
                  className="mt-6 inline-flex min-h-11 items-center rounded-md bg-stone-950 px-4 text-sm font-semibold text-white hover:bg-stone-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-950 focus-visible:ring-offset-2"
                >
                  Browse resources
                </button>
              </section>
            )}
          </div>
        ) : (
          <>
            <ProductHero />
            <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
              <div className="mb-8 flex flex-col justify-between gap-5 border-b border-stone-200 pb-6 md:flex-row md:items-end">
                <div>
                  <h2 className="text-3xl font-semibold text-stone-950">Guides, tools, and plans</h2>
                  <p className="mt-2 max-w-2xl text-base leading-7 text-stone-700">
                    The store supports the educational mission. It is organized around learning
                    paths and practical use, not product urgency.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-stone-300 bg-white px-3 py-1 text-sm text-stone-700"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>
              <ProductGrid products={products} onNavigate={(slug) => navigateTo(`/store/${slug}`)} />
            </section>
          </>
        )}
      </main>

      <footer className="border-t border-stone-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 text-sm leading-6 text-stone-600 sm:px-6 md:grid-cols-[1fr_auto]">
          <p>
            Rucking Revolution resources are built for practical civilian outdoor confidence,
            gradual training, and community use.
          </p>
          <p>External checkout only for v1. No accounts or subscriptions.</p>
        </div>
      </footer>
    </div>
  );
}
