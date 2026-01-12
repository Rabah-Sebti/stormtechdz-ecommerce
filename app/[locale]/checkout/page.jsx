import { getTranslations } from "next-intl/server";
import Link from "next/link";
import { getLangDir } from "rtl-detect";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CheckoutProductForm from "@/sections/home/checkout/CheckoutProductForm";
import { getPaymentAccountsData } from "@/utils/api";
import { HOST_URL } from "@/lib/constants";

export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | Checkout",
      default: "Checkout",
    },
    description: "Checkout products Storm teck services",

    alternates: {
      canonical: `${HOST_URL}/${locale}/checkout`,
    },
  };
}

async function page({ params: { locale } }) {
  const t = await getTranslations("Checkout");
  const direction = getLangDir(locale);
  const paymentData = await getPaymentAccountsData(locale);
  return (
    <div className="mb-10">
      <div className="bg-[#f7f9fc] px-4 md:px-16 xl:px-32 py-5">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">{t("cart")}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator direction={direction} />

            <BreadcrumbItem>
              <BreadcrumbPage>{t("checkout")}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <section className="flex flex-col justify-center max-w-2xl mx-4 md:mx-auto mt-4">
        <p className="font-medium text-fluid-xl">{t("billingDetails")}</p>
        <CheckoutProductForm paymentData={paymentData?.data} />
      </section>
    </div>
  );
}

export default page;
