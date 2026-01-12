"use client";
import PropTypes from "prop-types";

import { useSelector } from "@/redux/store";
import { sum } from "lodash";

ProductDetailsPrice.propTypes = {
  price: PropTypes.number,
};

function ProductDetailsPrice({ price }) {
  const { productOptions } = useSelector((state) => state.product);
  const newOptions = Object.values(productOptions).flat();
  const totalPriceAdded = sum(newOptions.map((product) => product.price));
  return (
    <p className="text-fluid-3xl my-2 text-primary font-bold">
      {price + totalPriceAdded}
      <span className="text-fluid-lg">DZD</span>
    </p>
  );
}

export default ProductDetailsPrice;
