import { siteConfig } from "@/lib/config";
import { siteContent } from "@/lib/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { BiographySection } from "@/components/sections/BiographySection";
import { DiscographySection } from "@/components/sections/DiscographySection";
import { VideosSection } from "@/components/sections/VideosSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { ContactSection } from "@/components/sections/ContactSection";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MusicGroup",
  name: siteContent.brand.name,
  description: siteConfig.description,
  url: siteConfig.url,
  genre: "Música angolana",
  email: siteContent.contact.details.email || undefined,
  telephone: siteContent.contact.details.phone || undefined,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Luanda",
    addressCountry: "AO",
  },
  sameAs: siteConfig.socials.map((social) => social.url),
  memberOf: {
    "@type": "Organization",
    name: "Laura Humba Official",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <BiographySection />
      <DiscographySection />
      <div className="border-t border-line/60 bg-surface/30 py-20 sm:py-24 lg:py-28">
        <div className="container-x grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-7">
            <VideosSection />
          </div>
          <div className="lg:col-span-5">
            <GallerySection />
          </div>
        </div>
      </div>
      <PartnersSection />
      <div className="py-20 sm:py-24 lg:py-28">
        <div className="container-x grid items-start gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <EventsSection />
          </div>
          <div className="lg:col-span-7">
            <ContactSection />
          </div>
        </div>
      </div>
    </>
  );
}
