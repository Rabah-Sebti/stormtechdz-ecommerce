"use client";
import PropTypes from "prop-types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

ProductCard.propTypes = {
  product: PropTypes.object,
};
function ProductCard({ product }) {
  const router = useRouter();
  let discountPercent = 0;
  if (product?.discount_price && product?.price) {
    discountPercent = (product.discount_price / product.price) * 100;
  }
  const navigate = useRouter();
  return (
    <>
      <Card
        className="relative cursor-pointer rounded-lg border-none z-10 group card2"
        onClick={() => router.push(`/products/${product.id}`)}
        style={{
          boxShadow: "2px 4px 8px 0 rgba(0, 0, 0, 5%)",
        }}
      >
        {product?.badge && (
          <div>
            <Badge className="absolute z-20 w-20 top-0 left-0 p-2 text-xs flex items-center justify-center rounded-tl-lg rounded-br-lg bg-[#1F2535] hover:bg-[#001D64]">
              {product.badge}
            </Badge>
          </div>
        )}
        <CardHeader className="p-0 relative">
          <div className="relative h-[160px] overflow-hidden">
            <Image
              src={product?.image || "/default_image.png"}
              className="rounded-t-lg object-cover"
              alt="product"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
          {!product.available && (
            <div className="py-2 px-2 hidden absolute bottom-0 z-10 group-hover:flex w-full">
              <p className="bg-[#F0F6FE] w-full px-2 py-1 rounded-lg text-fluid-sm text-primary-text">
                Product not available right now
              </p>
            </div>
          )}
        </CardHeader>
        <CardContent className="aspect-auto relative p-0">
          <div className="p-4">
            <p
              title={product?.name}
              className="text-fluid-xl font-medium text-primary-text line-clamp-1 mt-2"
            >
              {product?.name}
            </p>
            <p
              title=""
              className="text-fluid-xl 2xl:text-fluid-xl my-4 font-bold text-[#2184cf] text-ellipsis text-nowrap overflow-hidden"
            >
              <span className="text-fluid-2xl my-4 font-bold text-primary">
                {product?.discount_price
                  ? product?.discount_price
                  : product?.price}
                <span className="text-fluid-lg ml-0">DZD</span>
              </span>
              {product?.discount_price && (
                <span className="ml-1 line-through text-[#D0D1D3] text-fluid-lg">
                  {product?.price}
                  <span className="">DZD</span>
                </span>
              )}
            </p>
            <Button
              type="button"
              className="w-full h-[32px] xl:h-[36px] text-sm xl:text-lg rounded-lg disabled:bg-[#D0D1D3]"
              size="sm"
              onClick={(e) => {
                e.stopPropagation();
                navigate.push(`/products/${product.id}`);
              }}
              disabled={!product.available}
            >
              Buy Product
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default ProductCard;
