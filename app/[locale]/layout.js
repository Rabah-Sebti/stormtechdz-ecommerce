import { Inter } from "next/font/google";
import "../globals.css";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { getLangDir } from "rtl-detect";
import StoreProvider from "@/providers/StoreProvider";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { HOST_URL } from "@/lib/constants";
import NavigationPages from "@/components/NavigationPages";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | Storm Tech",
      default: "Storm Tech",
    },
    description:
      "Storm Tech dz Store for buying electronic computer devices in algeria setif",
    icons: {
      icon: "/logo.png",
    },
    openGraph: {
      title: "Storm Tech",
      description: "Storm Tech Store Website",
      url: HOST_URL,
      siteName: "Storm Tech",
      images: [
        {
          url: `${HOST_URL}/logo_white.jpeg`, // Must be an absolute URL
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Storm Tech",
      description: "Storm Tech Store Website",

      images: [`${HOST_URL}/logo_white.jpeg`], // Must be an absolute URL
    },

    alternates: {
      canonical: `${HOST_URL}/${locale}`,
      languages: {
        "en-US": `${HOST_URL}/en`, // English
        "fr-FR": `${HOST_URL}/fr`, // French
        ar: `${HOST_URL}/ar`, // Arabic
      },
    },
    other: {
      "google-site-verification": "TowIbk6lzTAIIwYbnJier7yyAYw9NrvjcMOBgx5kt5U",
    },
  };
}

export default async function RootLayout({ children, params: { locale } }) {
  const direction = getLangDir(locale);
  const messages = await getMessages();
  // const s = {
  //   "@context": "https://schema.org",
  //   "@graph": [
  //     {
  //       "@id": "https://www.ouedkniss.com/#identity",
  //       "@type": "Organization",
  //       description: "Vente matériels informatiques",
  //       name: "STORM TECH",
  //       url: "https://www.ouedkniss.com/store/23236/storm-tech",
  //       address: {
  //         "@type": "Text",
  //         value:
  //           "03, Rue Bella Touhami, 12 lots Park a Fourrage, Cité Laararessa. Sétif.",
  //       },
  //       location: {
  //         "@type": "Place",
  //         geo: {
  //           "@type": "GeoCoordinates",
  //           latitude: "36.19592343",
  //           longitude: "5.41377996",
  //         },
  //       },
  //       sameAs: ["STORM Tech STORE "],
  //     },
  //   ],
  // };
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Storm Tech dz",
    image: "https://stormtechdz.com/logo.png",
    "@id": "https://stormtechdz.com",
    url: "https://stormtechdz.com",
    telephone: "+213781049528",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Rue Bella Touhami, 12 lots Parck a fourrage",
      addressLocality: "Setif",
      addressRegion: "Algeria",
      postalCode: "19000",
      addressCountry: "DZ",
    },
    // geo: {
    //   "@type": "GeoCoordinates",
    //   latitude: "36.1960397687007",
    //   longitude: "5.415248303242622",
    // },
    location: {
      "@type": "Place",
      geo: {
        "@type": "GeoCoordinates",
        latitude: "36.1960397687007",
        longitude: "5.415248303242622",
      },
    },
    sameAs: ["Storm Tech", "Storm tech Store", "Storm Tech Setif"],
  };

  return (
    <html lang={locale} dir={direction}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages}>
          <StoreProvider>
            <Toaster />
            <Header locale={locale} />
            <div className="min-h-[80vh]">
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
              />
              {children}
            </div>

            <Footer locale={locale} />
            <NavigationPages />
          </StoreProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
