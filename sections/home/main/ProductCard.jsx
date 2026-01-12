"use client";
import PropTypes from "prop-types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

const badges = {
  new: "Nouveau",
  flash_sale: "Vente Flash",
  promo: "Promotion",
};

ProductCard.propTypes = {
  product: PropTypes.object,
};

function ProductCard({ product }) {
  const navigate = useRouter();
  const t = useTranslations("products");
  const hasDiscount = product?.discount_price !== null;
  const productPrice = hasDiscount ? product.discount_price : product.price;

  return (
    <Card className="relative rounded-xl  border-0 boxShadow-2 card_product p-0">
      <CardHeader className="p-0 relative h-[160px]">
        <Image
          onClick={() => navigate.push(`/products/${product.id}`)}
          src={product?.image || "/default_image.png"}
          className="rounded-t-xl object-cover cursor-pointer"
          alt="Product Image"
          sizes="(max-width: 768px) 100vw, 33vw"
          fill
        />
        {product?.watermark !== "none" && (
          <span
            className="absolute top-0 left-0 p-2 rounded-tl-lg rounded-br-lg text-xs text-center"
            style={{
              color: "white",
              backgroundColor: "#1F2535",
              marginTop: "0px",
              minWidth: "60px",
            }}
          >
            {badges[product.watermark]}
          </span>
        )}
      </CardHeader>
      <CardContent className=" p-4 ">
        <div
          className="cursor-pointer mb-2"
          onClick={() => navigate.push(`/products/${product.id}`)}
          style={{ cursor: "pointer" }}
        >
          <p
            title={product?.name}
            className="text-lg font-bold overflow-hidden text-ellipsis text-nowrap"
          >
            {product?.name}
          </p>
          <p className="text-lg font-bold text-primary mb-2">
            {productPrice} DA
            {hasDiscount && (
              <>
                <span className="line-through text-sm ml-1 text-black">
                  {product.price} DA
                </span>
              </>
            )}
          </p>
        </div>
        <Button
          type="button"
          variant="default"
          className="w-[100%] text-sm rounded-lg"
          onClick={() => navigate.push(`/products/${product.id}`)}
        >
          {t("buyNow")}
        </Button>
      </CardContent>
    </Card>
  );
}

export default ProductCard;
