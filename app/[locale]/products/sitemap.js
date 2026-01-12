import { defaultLocale, locales } from "@/config";
import { getProductsData } from "@/utils/api";

const host = "https://stormtechdz.com";

export default async function sitemap() {
  // Google's limit is 50,000 URLs per sitemap
  //   console.log("pppppppppppppppppppp", params);

  //   const { locale } = params;
  //   const start = id * 50000;
  //   const end = start + 50000;
  const products = await getProductsData(defaultLocale);

  return products.data.map((product) => ({
    url: `${host}/${defaultLocale}/product/${product.id}`,
    lastModified: product.created_at,
    alternates: {
      languages: Object.fromEntries(
        locales.map((lng) => [lng, `${host}/${lng}/product/${product.id}`])
      ),
    },
  }));
}
