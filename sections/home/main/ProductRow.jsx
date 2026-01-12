"use client";
import PropTypes from "prop-types";
import Image from "next/image";
import { useRouter } from "next/navigation";

ProductRow.propTypes = {
  product: PropTypes.object,
  shadow: PropTypes.bool,
  smView: PropTypes.bool,
};

function ProductRow({ product, shadow = true, smView = false }) {
  const navigate = useRouter();
  const imageSize = smView ? 70 : 120;
  const textSize = smView ? "text-sm" : "text-lg";

  return (
    <div
      className={`relative rounded-xl m-2 border-0 card_product ${
        shadow ? "boxShadow-2" : ""
      } flex items-center`}
      onClick={() => navigate.push(`/products/${product.id}`)}
      style={{ cursor: "pointer" }}
    >
      <Image
        src={product?.image || "/default_image.png"}
        className={`rounded-xl ${
          smView ? "h-[70px]" : "h-[120px]"
        } mr-2 object-fill`}
        alt="Product Image"
        width={imageSize}
        height={imageSize}
      />
      <div>
        <p
          title={product?.name}
          className={`${textSize} font-bold line-clamp-1`}
        >
          {product?.name}
        </p>
        <p className={`${textSize} font-bold text-primary mb-2`}>
          {product?.price} DA
        </p>
      </div>
    </div>
  );
}

export default ProductRow;
