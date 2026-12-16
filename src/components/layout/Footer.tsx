import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/lib/config";
import { siteContent } from "@/lib/content";
import { BrandIcon } from "@/components/icons/BrandIcon";

export function Footer() {
  const rights = siteContent.footer.rights;

  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface/60">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/imagens/imagem-03.jpeg)" }}
      />
      <div aria-hidden="true" className="absolute inset-0 bg-black/65" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75"
      />
      <div className="absolute inset-x-0 top-0 h-px hairline-gold" />
      <div className="container-x relative flex flex-col items-center gap-8 py-12">
        <Link
          href="/#inicio"
          className="flex flex-col items-center gap-3"
          aria-label={siteContent.brand.name}
        >
          <Image
            src={siteContent.brand.logo}
            alt={siteContent.brand.name}
            width={400}
            height={160}
            className="h-28 w-auto sm:h-40 lg:h-56"
          />
        </Link>

        <p className="text-center font-script text-2xl text-gold-light sm:text-3xl">
          {siteContent.footer.scriptLine} ♡
        </p>

        <div className="flex items-center gap-5">
          {siteConfig.socials.map((social) => (
            <a
              key={social.platform}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-white/80 transition-all hover:border-gold-light hover:text-gold-light"
            >
              <BrandIcon platform={social.platform} className="h-4 w-4" />
            </a>
          ))}
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-line/70 pt-6 text-center text-xs text-muted/80 sm:w-full sm:flex-row sm:justify-between sm:text-left">
          <p>{rights}</p>
          <p>
            {siteContent.footer.creditPrefix}{" "}
            {siteContent.footer.creditUrl ? (
              <a
                href={siteContent.footer.creditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold transition-colors hover:text-gold-light"
              >
                {siteContent.footer.creditName}
              </a>
            ) : (
              <span className="text-gold">{siteContent.footer.creditName}</span>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
