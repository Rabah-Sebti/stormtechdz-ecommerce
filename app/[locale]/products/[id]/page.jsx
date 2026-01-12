import { Facebook, Instagram } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";
import { HOST_URL } from "@/lib/constants";
import ProductDetailsActions from "@/sections/home/products/details/ProductDetailsActions";
import ProductDetailsOptions from "@/sections/home/products/details/ProductDetailsOptions";
import ProductDetailsPrice from "@/sections/home/products/details/ProductDetailsPrice";
import ProductImages from "@/sections/home/products/details/ProductImages";
import RelatedProducts from "@/sections/home/products/details/RelatedProducts";
import { getProductDetailData } from "@/utils/api";

function stripHtmlTags(html) {
  return html.replace(/<[^>]*>/g, "");
}

export async function generateMetadata({ params }, parent) {
  // fetch data
  const product = await getProductDetailData(params.id, params.locale);
  const images = product?.data?.product?.media_urls?.images || [];
  // optionally access and extend (rather than replace) parent metadata
  const previousImages = (await parent).openGraph?.images || [];
  const plainDescription = stripHtmlTags(product?.data?.product?.description);
  const url = `${HOST_URL}/${params.locale}/products/${product.data.product.id}`;
  const newImages = images.map((imgUrl) => ({
    url: imgUrl,
    width: 800, // Set your desired width here
    height: 600, // Set your desired height here
    alt: product.data.product.name, // Set your custom alt text here
  }));
  return {
    title: product.data.product.name,
    description: plainDescription,
    openGraph: {
      images: [...newImages, ...previousImages],
      title: product.data.product.name,
      description: plainDescription,
      url: "https://control.stormtechdz.com",
    },
    alternates: {
      canonical: url,
      languages: {
        "en-US": `${HOST_URL}/en/products/${product.data.product.id}`, // English
        "fr-FR": `${HOST_URL}/fr/products/${product.data.product.id}`, // French
        ar: `${HOST_URL}/ar/products/${product.data.product.id}`, // Arabic
      },
    },
  };
}

async function page({ params }) {
  const direction = getLangDir(params.locale);
  const t = await getTranslations("products");
  const productDetails = await getProductDetailData(params.id, params.locale);

  const productUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/product/${params.id}`;
  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    productUrl
  )}`;
  const productDescription = `Check out this product: ${productDetails?.data?.product?.name}`;
  const telegramShareUrl = `https://t.me/share/url?url=${encodeURIComponent(
    productUrl
  )}&text=${encodeURIComponent(productDescription)}`;
  const whatsappShareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(
    productDescription
  )}`;
  return (
    <div className="bg-[#FFFFFF] mb-10">
      <section className="bg-[#f7f9fc] px-4 md:px-16 xl:px-32 py-5 h-16">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">{t("home")}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator direction={direction} />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/products">{t("products")}</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator direction={direction} />
            <BreadcrumbItem>
              <BreadcrumbPage>
                {productDetails?.data?.product?.name}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>
      <div className="my-6 mx-4 md:mx-16 xl:mx-32">
        <section className="grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-5">
            <ProductImages
              id={params.id}
              data={productDetails?.data?.product?.media_urls}
            />
          </div>
          <div className="col-span-12 md:col-span-7 ">
            <p className="text-fluid-base">
              {productDetails?.data?.product?.product_category?.name}
            </p>
            <p className="text-fluid-xl mt-2">
              {productDetails.data?.product?.name}
            </p>
            <ProductDetailsPrice price={productDetails?.data?.product?.price} />

            <div className="flex flex-row gap-1 items-center my-2">
              <span
                className="bg-white border border-[#1F2535] text-primary p-2 rounded-lg  text-xs text-center"
                style={{
                  minWidth: "60px",
                }}
              >
                {productDetails?.data?.product?.available
                  ? t("inStock")
                  : t("notAvailable")}
              </span>
              <span
                className="p-2  rounded-lg text-xs text-center"
                style={{
                  color: "white",
                  backgroundColor: "#1F2535",
                  marginTop: "0px",
                  minWidth: "60px",
                }}
              >
                {productDetails?.data?.product?.used ? t("used") : t("new")}
              </span>
            </div>

            {productDetails?.data?.product?.specification && (
              <div
                className=" mt-4"
                dangerouslySetInnerHTML={{
                  __html: productDetails.data.product.specification,
                }}
              ></div>
            )}
            <ProductDetailsOptions
              productOptions={productDetails.data.product.product_options}
            />

            <ProductDetailsActions product={productDetails?.data?.product} />
          </div>
        </section>
        <div className="flex flex-col gap-3 mt-4">
          <div className="flex flex-col md:flex-row items-center gap-2 bg-[#D0D1D3] bg-opacity-10 px-4 py-2 rounded-lg">
            <p className="text-fluid-lg uppercase">{t("shareProduct")}</p>
            <div className="flex flex-row items-center gap-2 flex-wrap">
              <Link
                href={facebookShareUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="border border-[#0C0C0D] w-36 h-10 flex items-center justify-center rounded-lg">
                  <Facebook /> <p className="ml-1">{t("viaFacebook")}</p>
                </div>
              </Link>

              <Link
                href={telegramShareUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="border border-[#0C0C0D] w-36 h-10 flex items-center justify-center rounded-lg">
                  <Instagram /> <p className="ml-1">{t("viaTelegram")}</p>
                </div>
              </Link>
              <Link
                href={whatsappShareUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <div className="border border-[#0C0C0D] w-36 h-10 flex items-center justify-center rounded-lg">
                  <Instagram /> <p className="ml-1">{t("viaWhatsup")}</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <section className="bg-[#F0F6FE] px-4 md:px-16 xl:px-32 my-6 py-6">
        <h3 className="text-fluid-lg font-medium">{t("description")}</h3>
        <Separator className="mt-2" />
        <div
          className=" mt-4"
          dangerouslySetInnerHTML={{
            __html: productDetails.data.product?.description,
          }}
        ></div>
      </section>
      <section className="px-4 md:px-16 xl:px-32">
        <h2 className="my-4 text-fluid-lg font-medium">
          {t("relatedProducts")}
        </h2>
        <RelatedProducts
          productRelatedProduct={productDetails?.data?.related}
        />
      </section>
    </div>
  );
}

export default page;
