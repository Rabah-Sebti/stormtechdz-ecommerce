import dynamic from "next/dynamic";
import Skeleton from "@/components/ui/skeleton";
import FeaturedProducts from "@/sections/home/main/FeaturedProducts";
import Brands from "@/sections/home/main/Brands";
const Slider = dynamic(() => import("@/sections/home/main/Slider"), {
  loading: () => <Skeleton className="h-[520px] w-full rounded-xl" />,
});
import BestSellerProducts from "@/sections/home/main/BestSellerProducts";
import FlashSaleProducts from "@/sections/home/main/FlashSaleProducts";
import NewProducts from "@/sections/home/main/NewProducts";
import { getSlidesData } from "@/utils/api";
import Faqs from "@/sections/home/main/Faqs";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import SkeletonProductList from "@/components/skeleton/SkeletonProductList";
import SkeletonBrandsList from "@/components/skeleton/SkeletonBrandsList";
import SkeletonBestSellerProducts from "@/components/skeleton/SkeletonBestSellerProducts";
import SkeletonFlashProduct from "@/components/skeleton/SkeletonFlashProduct";
import { HOST_URL } from "@/lib/constants";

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

    alternates: {
      canonical: `${HOST_URL}/${locale}`,
      languages: {
        "en-US": `${HOST_URL}/en`, // English
        "fr-FR": `${HOST_URL}/fr`, // French
        ar: `${HOST_URL}/ar`, // Arabic
      },
    },
  };
}

export default async function Home({ params: { locale } }) {
  const t = await getTranslations("Index");
  const slides = await getSlidesData(locale);

  return (
    <main>
      <div className="px-4 md:px-16 xl:px-32 z-10">
        <div className="my-6">
          <Slider data={slides?.data} />
        </div>
        <div className="grid grid-cols-4 gap-4 my-6">
          <div className="col-span-4 md:col-span-1 gap-2">
            <Suspense fallback={<SkeletonFlashProduct />}>
              <FlashSaleProducts
                title={t("flashSalesProducts")}
                locale={locale}
              />
            </Suspense>
            <Faqs title={t("faqs")} />
          </div>
          <div className="col-span-4 md:col-span-3">
            <Suspense fallback={<SkeletonProductList />}>
              <FeaturedProducts locale={locale} title={t("featuredProducts")} />
            </Suspense>
            <Suspense fallback={<SkeletonBrandsList />}>
              <Brands title={t("brands")} locale={locale} />
            </Suspense>
            <Suspense fallback={<SkeletonBestSellerProducts />}>
              <BestSellerProducts
                title={t("TopSellingProducts")}
                locale={locale}
              />
            </Suspense>
            <Suspense fallback={<SkeletonProductList />}>
              <NewProducts title={t("newArrivals")} locale={locale} />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
