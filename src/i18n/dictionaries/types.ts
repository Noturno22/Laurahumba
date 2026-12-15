import type { SiteContent } from "@/lib/types";

export type Dictionary = SiteContent & {
  ui: {
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    navPrimary: string;
    navMobile: string;
    backToTop: string;
    close: string;
    playVideo: string;
    watchOnYouTube: string;
    showMore: string;
    showLess: string;
    openImage: string;
    galleryLabel: string;
    prev: string;
    next: string;
    loading: string;
    sendAnother: string;
    eventsEmpty: string;
    partnersEmpty: string;
    portraitLabel: string;
    officialPortrait: string;
    aboutArtist: string;
    musicTransforms: string;
    musicTransformsSubtitle: string;
    contactUs: string;
    seeDiscography: string;
    bioQuoteNote: string;
    errorOps: string;
    errorTitle: string;
    errorBody: string;
    errorRetry: string;
    errorHome: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundHome: string;
    langLabel: string;
  };
  meta: {
    homeTitle: string;
    homeDescription: string;
    bioTitle: string;
    bioDescription: string;
    keywords: string[];
  };
};
