export const siteConfig = {
  name: "Laura Humba",
  description:
    "Site oficial da cantora angolana Laura Humba. Música, emoção e identidade de Luanda para o mundo.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://github.com/Noturno22/WEBartists",
  locale: "pt_AO",
  language: "pt",
  themeColor: "#050505",
  contactEmail: "",
  phone: "",
  whatsappNumber: "",
  socials: [
    {
      platform: "youtube" as const,
      url: "https://www.youtube.com/@laurahumbahumba3734",
      label: "YouTube",
    },
    {
      platform: "instagram" as const,
      url: "https://www.instagram.com/laura__humba/",
      label: "Instagram",
    },
    {
      platform: "spotify" as const,
      url: "https://open.spotify.com/album/38Cug3q7dIh9vuKynRkKVv",
      label: "Spotify",
    },
  ],
  musicPlatforms: [
    {
      name: "Spotify",
      url: "https://open.spotify.com/album/38Cug3q7dIh9vuKynRkKVv",
    },
    {
      name: "Apple Music",
      url: "https://music.apple.com/us/album/toma-conta-single/1869547094",
    },
    { name: "Deezer", url: "https://www.deezer.com/album/898474862" },
  ],
  whatsappUrl: "",
  emailSubjectFallback: "Contacto pelo site oficial",
} as const;

export type SiteConfig = typeof siteConfig;
