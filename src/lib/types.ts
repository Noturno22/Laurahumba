export type NavItem = {
  label: string;
  href: string;
};

export type SocialPlatform =
  | "youtube"
  | "instagram"
  | "tiktok"
  | "spotify"
  | "x"
  | "facebook"
  | "whatsapp";

export type SocialLink = {
  platform: SocialPlatform;
  url: string;
  label: string;
};

export type MusicPlatform = {
  name: string;
  url: string;
};

export type StatIcon = "trophy" | "music" | "play";

export type Stat = {
  value: string;
  label: string;
  icon: StatIcon;
};

export type ReleaseType = "Album" | "Single" | "EP";

export type Album = {
  title: string;
  type: ReleaseType;
  year: string;
  url?: string;
  cover?: string;
  accent: string;
};

export type VideoItem = {
  title: string;
  duration?: string;
  youtubeId?: string;
  url?: string;
  thumbnail?: string;
};

export type GalleryItem = {
  src?: string;
  alt: string;
  caption?: string;
  accent: string;
};

export type Partner = {
  name: string;
  url?: string;
  logo?: string;
  descriptor?: string;
};

export type EventItem = {
  dateISO: string;
  dateLabel: string;
  title: string;
  venue: string;
  url?: string;
};

export type ContactPurpose = "contact" | "booking" | "partnership";

export type StoreCategory = "merch" | "tickets";

export type StoreProduct = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: StoreCategory;
  meta?: string;
  badge?: string;
  accent?: string;
  image?: string;
};

export type StoreTab = { value: "all" | StoreCategory; label: string };

export type ContactDetails = {
  phone?: string;
  phoneHref?: string;
  email?: string;
  location: string;
  instagram?: string;
};

export type SiteContent = {
  brand: {
    name: string;
    monogram: string;
    logo: string;
    tagline: string;
  };
  nav: NavItem[];
  hero: {
    titleLine1: string;
    titleLine2: string;
    scriptLine: string;
    scriptLines?: string[];
    lead: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    listenCta: { label: string; href: string };
    quote: { text: string; author: string };
    portrait?: string;
  };
  biography: {
    title: string;
    paragraphs: string[];
    cta: { label: string; href: string };
    quotePanel: string;
    stats: Stat[];
    portraitAlt: string;
    portrait?: string;
  };
  discography: {
    title: string;
    subtitle: string;
    cta: { label: string; href: string };
    albums: Album[];
  };
  videos: {
    title: string;
    subtitle: string;
    cta: { label: string; href: string };
    featured: VideoItem;
    items: VideoItem[];
  };
  gallery: {
    title: string;
    subtitle: string;
    cta: { label: string; href: string };
    items: GalleryItem[];
  };
  partners: {
    title: string;
    subtitle: string;
    cta: { label: string; href: string };
    items: Partner[];
  };
  events: {
    title: string;
    subtitle: string;
    items: EventItem[];
  };
  store: {
    eyebrow: string;
    title: string;
    subtitle: string;
    orderLabel: string;
    orderMessage: string;
    orderNote: string;
    tabs: StoreTab[];
    products: StoreProduct[];
  };
  contact: {
    title: string;
    subtitle: string;
    details: ContactDetails;
    form: {
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      submitLabel: string;
      successMessage: string;
      errorMessage: string;
      subjects: { value: ContactPurpose; label: string }[];
      bookingFields: {
        phone: string;
        eventType: string;
        eventDate: string;
        location: string;
      };
      errors: {
        name: string;
        email: string;
        subject: string;
        message: string;
        required: string;
      };
    };
  };
  footer: {
    scriptLine: string;
    rights: string;
    creditPrefix: string;
    creditName: string;
    creditUrl?: string;
  };
};
