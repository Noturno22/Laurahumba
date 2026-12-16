import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Reveal } from "@/components/ui/Reveal";
import { StoreCatalog } from "@/components/sections/StoreCatalog";

type Params = Promise<{ lang: string }>;

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = await getDictionary(lang);

  return {
    title: dict.meta.storeTitle,
    description: dict.meta.storeDescription,
    alternates: { canonical: "/loja" },
    openGraph: {
      title: `${dict.meta.storeTitle} | ${dict.brand.name}`,
      description: dict.meta.storeDescription,
      url: "/loja",
    },
  };
}

export default async function LojaPage({ params }: { params: Params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const store = dict.store;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: store.title,
    itemListElement: store.products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.name,
        description: product.description,
        offers: {
          "@type": "Offer",
          price: product.price,
          priceCurrency: "AOA",
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  return (
    <div className="bg-ink pt-28 pb-20 sm:pt-32 sm:pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-gold">
              {store.eyebrow}
            </span>
            <h1 className="font-display text-4xl font-bold text-gold-gradient sm:text-5xl">
              {store.title}
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {store.subtitle}
            </p>
            <div className="h-px w-24 hairline-gold" aria-hidden="true" />
          </div>
        </Reveal>

        <StoreCatalog store={store} />
      </div>
    </div>
  );
}
