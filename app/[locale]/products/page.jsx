import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { getLocale, getTranslations } from "next-intl/server";
import { getLangDir } from "rtl-detect";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
const ProductsForm = dynamic(
  () => import("@/sections/home/products/ProductsForm"),
  {
    loading: () => <SkeletonProductList />,
  }
);
import SkeletonProductList from "@/components/skeleton/SkeletonProductList";
import { HOST_URL } from "@/lib/constants";

// export const metadata = {
//   title: "Storm Tech Products",
//   description:
//     "Storm Teck Store Website explore products like pc portable or other electronic computer devices in algeria setif ",
// };
export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | Storm Tech Products",
      default: "Storm Tech Products",
    },
    description:
      "Storm Teck Store Website explore products like pc portable or other electronic computer devices in algeria setif",

    alternates: {
      canonical: `${HOST_URL}/${locale}/products`,
      languages: {
        "en-US": `${HOST_URL}/en/products`, // English
        "fr-FR": `${HOST_URL}/fr/products`, // French
        ar: `${HOST_URL}/ar/products`, // Arabic
      },
    },
  };
}

export default async function page({ searchParams }) {
  const t = await getTranslations("products");
  const locale = await getLocale();
  const direction = getLangDir(locale);
  return (
    <div className="relative bg-[#FAFAFA] ">
      <div className="mx-4 md:mx-16 xl:mx-32">
        <div className="relative h-[200px] my-6">
          <Image
            className="object-cover rounded-lg w-full"
            src="/shop-header.png"
            alt="shop"
            sizes="(max-width: 768px) 100vw, 33vw"
            fill
          />
          <div className="absolute top-[40%] w-full flex flex-col items-center justify-center gap-2">
            <p className=" text-white text-center w-full px-2 text-lg md:text-2xl xl:text-4xl font-bold">
              {t("title")}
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
                    {t("products")}
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>
        </div>
        <ProductsForm queryParams={searchParams} />
      </div>
    </div>
  );
}
