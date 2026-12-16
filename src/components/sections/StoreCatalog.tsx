"use client";

import { useState } from "react";
import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { siteContent } from "@/lib/content";
import type { SiteContent, StoreCategory, StoreProduct } from "@/lib/types";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { Button } from "@/components/ui/Button";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder";

type Store = SiteContent["store"];

const priceFormatter = new Intl.NumberFormat("pt-AO", {
  maximumFractionDigits: 0,
});

function formatPrice(price: number) {
  return `${priceFormatter.format(price)} Kz`;
}

function whatsappNumber() {
  return (siteContent.contact.details.phone ?? "").replace(/\D/g, "");
}

function orderHref(store: Store, product: StoreProduct) {
  const message = store.orderMessage
    .replace("{product}", product.name)
    .replace("{price}", formatPrice(product.price));
  return `https://wa.me/${whatsappNumber()}?text=${encodeURIComponent(message)}`;
}

function ProductCard({ store, product }: { store: Store; product: StoreProduct }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface/70 transition hover:border-gold/50">
      <div className="relative aspect-[4/5] overflow-hidden">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <MediaPlaceholder
            label={product.name}
            monogram={siteContent.brand.monogram}
            accent={product.accent}
            aspect="aspect-auto"
            className="h-full w-full"
          />
        )}
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-ink">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="font-display text-lg font-semibold text-white">
            {product.name}
          </h3>
          {product.meta ? (
            <p className="mt-1 text-xs uppercase tracking-widest text-gold/90">
              {product.meta}
            </p>
          ) : null}
        </div>
        <p className="flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>
        <div className="flex items-center justify-between gap-3 border-t border-line/70 pt-4">
          <span className="font-display text-xl font-bold text-gold-gradient">
            {formatPrice(product.price)}
          </span>
          <Button
            href={orderHref(store, product)}
            target="_blank"
            rel="noopener noreferrer"
            variant="gold"
            className="px-4 py-2.5 text-xs"
          >
            {store.orderLabel}
          </Button>
        </div>
      </div>
    </article>
  );
}

export function StoreCatalog({ store }: { store: Store }) {
  const [active, setActive] = useState<"all" | StoreCategory>("all");

  const products =
    active === "all"
      ? store.products
      : store.products.filter((product) => product.category === active);

  const details = siteContent.contact.details;

  return (
    <div className="mt-10 flex flex-col gap-8">
      <div className="flex flex-wrap gap-2" role="group" aria-label={store.title}>
        {store.tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            aria-pressed={active === tab.value}
            onClick={() => setActive(tab.value)}
            className={`rounded-full border px-5 py-2 text-xs font-semibold uppercase tracking-widest transition sm:text-sm ${
              active === tab.value
                ? "border-gold bg-gold/10 text-gold-light"
                : "border-line text-muted hover:border-gold/60 hover:text-gold-light"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} store={store} product={product} />
        ))}
      </div>

      <div className="rounded-2xl border border-line bg-surface/70 p-6">
        <p className="text-sm leading-relaxed text-muted">{store.orderNote}</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button
            href={`https://wa.me/${whatsappNumber()}`}
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="px-4 py-2.5 text-xs"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp
          </Button>
          {details.email ? (
            <Button
              href={`mailto:${details.email}`}
              variant="outline"
              className="px-4 py-2.5 text-xs"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {details.email}
            </Button>
          ) : null}
          {details.instagram ? (
            <Button
              href={details.instagram}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              className="px-4 py-2.5 text-xs"
            >
              <BrandIcon platform="instagram" className="h-4 w-4" />
              Instagram
            </Button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
