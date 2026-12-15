import type { SocialPlatform } from "@/lib/types";
import {
  SiFacebook,
  SiInstagram,
  SiSpotify,
  SiTiktok,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { FaWhatsapp } from "react-icons/fa";

const icons: Record<SocialPlatform, typeof SiYoutube> = {
  youtube: SiYoutube,
  instagram: SiInstagram,
  tiktok: SiTiktok,
  spotify: SiSpotify,
  x: SiX,
  facebook: SiFacebook,
  whatsapp: FaWhatsapp,
};

type Props = {
  platform: SocialPlatform;
  className?: string;
  title?: string;
};

export function BrandIcon({ platform, className = "h-5 w-5", title }: Props) {
  const Icon = icons[platform];
  return <Icon className={className} aria-hidden="true" focusable="false" title={title} />;
}
