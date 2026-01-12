"use client";
import PropTypes from "prop-types";

import { useEffect, useState } from "react";
import ProductDetailsOption from "./ProductDetailsOption";

ProductDetailsOptions.propTypes = {
  productOptions: PropTypes.array,
};

function ProductDetailsOptions({ productOptions }) {
  const [selectedOptions, setSelectedOptions] = useState([]);
  useEffect(() => {
    const initialSelectedItems = {};
    productOptions.forEach((category) => {
      initialSelectedItems[category.name] = [];
    });
    setSelectedOptions(initialSelectedItems);
  }, []);

  return (
    <div className="relative">
      {productOptions.map((option, index) => (
        <ProductDetailsOption
          key={index}
          option={option}
          selectedOptions={selectedOptions}
          setSelectedOptions={setSelectedOptions}
        />
      ))}
    </div>
  );
}

export default ProductDetailsOptions;
