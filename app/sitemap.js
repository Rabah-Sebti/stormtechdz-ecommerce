import { defaultLocale, locales } from "@/config";

// Can be imported from shared config
// const defaultLocale = 'en'
// const locales = ['en', 'de'] ;

// Adapt this as necessary
const pathnames = ["/", "/products", "/contact", "/about"];
const host = "https://stormtechdz.com";

export default async function sitemap() {
  function getUrl(pathname, locale) {
    return `${host}/${locale}${pathname === "/" ? "" : pathname}`;
  }

  const routes = pathnames.map((pathname) => ({
    url: getUrl(pathname, defaultLocale),
    lastModified: new Date(),
    alternates: {
      languages: Object.fromEntries(
        locales.map((locale) => [locale, getUrl(pathname, locale)])
      ),
    },
  }));
  return [...routes];
}
