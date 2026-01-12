"use client";
import PropTypes from "prop-types";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pageCountProducts } from "@/config";
import { getFiltredProducts } from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

ProductFilterBrands.propTypes = {
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  title: PropTypes.string,
  setFilters: PropTypes.func,
};

function ProductFilterBrands({ setProducts, setPage, title, setFilters }) {
  const [openBrands, setOpenBrands] = useState(false);
  const { brands } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const { setValue, watch, control } = useFormContext();
  const values = watch();
  const handleBrandClick = (value) => {
    const { id, name } = value;
    const filter = {
      id: "BRAND",
      label: "brand",
      value: name,
    };
    setFilters((prev) => {
      const newFilters = prev.filter(
        (filterItem) => filterItem.label !== "brand"
      );
      return [...newFilters, filter];
    });
    setValue("brand", id);
    const params = {
      categories: [values.categories],
      sub_categories: values.sousCategories ? [values.sousCategories] : [],
      brands: [id],
      offer: values.offer ? [values.offer] : [],
      prices: [...values.price],
      limit: pageCountProducts,
      offset: 0,
    };
    dispatch(getFiltredProducts(setProducts, params));
    setPage(1);
  };
  return (
    <Card className="p-0 rounded-xl mt-2 border-none">
      <CardHeader className="p-4 rounded-t-lg">
        <CardTitle className="flex justify-between items-center font-semibold text-fluid-lg">
          <p>{title}</p>
          {openBrands ? (
            <Minus
              onClick={() => setOpenBrands(false)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          ) : (
            <Plus
              onClick={() => setOpenBrands(true)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          )}
        </CardTitle>
      </CardHeader>
      {openBrands && (
        <CardContent>
          <ul className="my-2">
            {brands.map((brand, index) => (
              <li
                key={index}
                style={{
                  animation: `fadeIn 0.5s linear ${0.05 * (index + 1)}s both`,
                }}
              >
                <p
                  className={`text-fluid-sm p-1 hover:bg-primary/10 rounded cursor-pointer ${
                    values.brand === brand.id
                      ? "text-primary"
                      : "text-primary-text"
                  }`}
                  onClick={() => handleBrandClick(brand)}
                >
                  {brand.name}
                </p>
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  );
}

export default ProductFilterBrands;
