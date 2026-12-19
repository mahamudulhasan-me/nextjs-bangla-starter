import type { MetadataRoute } from "next";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { defaultLocale, localeTags } from "@/lib/i18n/config";

export default function manifest(): MetadataRoute.Manifest {
  const dict = getDictionary(defaultLocale);
  return {
    name: dict.siteName,
    short_name: dict.siteName,
    description: dict.home.description,
    lang: localeTags[defaultLocale],
    start_url: `/${defaultLocale}`,
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0b5d3b",
  };
}
