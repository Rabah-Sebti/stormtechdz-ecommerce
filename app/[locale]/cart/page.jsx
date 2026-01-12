import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { getLangDir } from "rtl-detect";
import dynamic from "next/dynamic";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { HOST_URL } from "@/lib/constants";
const ProductCart = dynamic(() => import("@/sections/home/cart/ProductCart"), {
  ssr: false,
});

export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | Cart",
      default: "Cart",
    },
    description: "Cart products Storm teck services",

    alternates: {
      canonical: `${HOST_URL}/${locale}/cart`,
      languages: {
        "en-US": `${HOST_URL}/en/cart`, // English
        "fr-FR": `${HOST_URL}/fr/cart`, // French
        ar: `${HOST_URL}/ar/cart`, // Arabic
      },
    },
  };
}

async function page({ params: { locale } }) {
  const direction = getLangDir(locale);
  const t = await getTranslations("Cart");
  return (
    <div className="relative">
      <div className="mx-4 md:mx-16 xl:mx-32">
        <div className="relative h-[170px] my-6">
          <Image
            className="object-cover rounded-lg "
            src="/shop-header.png"
            alt="shop"
            fill
          />
          <div className="absolute top-[40%] w-full flex flex-col items-center justify-center gap-2">
            <p className=" text-white text-center w-full px-2 text-lg md:text-2xl xl:text-4xl font-bold">
              {t("cart")}
            </p>
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link className="text-white" href="/">
                      {t("home")}
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator direction={direction} />

                <BreadcrumbItem>
                  <BreadcrumbPage className="text-primary">
                    {t("cart")}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
        <ProductCart />
      </div>
    </div>
  );
}

export default page;
