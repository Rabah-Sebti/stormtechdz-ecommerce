"use client";
import PropTypes from "prop-types";

import Image from "next/image";
import { useRouter } from "next/navigation";

BrandItem.propTypes = {
  brand: PropTypes.object,
};

function BrandItem({ brand }) {
  const navigate = useRouter();
  return (
    <div
      onClick={() => navigate.push(`/products?brand=${brand.id}`)}
      style={{ cursor: "pointer" }}
    >
      <Image
        src={brand?.image || "/default_image.png"}
        alt="Brand Image"
        width={160}
        height={90}
      />
    </div>
  );
}

export default BrandItem;
