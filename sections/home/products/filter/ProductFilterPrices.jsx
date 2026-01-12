"use client";
import PropTypes from "prop-types";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormField, FormItem } from "@/components/ui/form";
import { Slider } from "@/components/ui/slider";
import { useFormContext } from "react-hook-form";
import { useDispatch, useSelector } from "@/redux/store";
import { getFiltredProducts } from "@/redux/slices/product";
import { useDebounce } from "@/hooks/useDebounce";
import { pageCountProducts } from "@/config";

ProductFilterPrices.propTypes = {
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  title: PropTypes.string,

  description: PropTypes.string,
  setFilters: PropTypes.func,
};

function ProductFilterPrices({
  setProducts,
  setPage,
  title,
  description,
  setFilters,
}) {
  const dispatch = useDispatch();
  const { watch, control, setValue } = useFormContext();
  const values = watch();
  const { prices } = useSelector((state) => state.product);
  const handlePricesChange = (newVal) => {
    const filter = {
      id: "PRICE",

      label: "price",
      value: `${newVal[0]} -- ${newVal[1]}`,
    };
    setFilters((prev) => {
      const newFilters = prev.filter(
        (filterItem) => filterItem.label !== "price"
      );
      return [...newFilters, filter];
    });
    debouncedRequest();
    return newVal;
  };
  const debouncedRequest = useDebounce(() => {
    const params = {
      categories: values.categories ? [values.categories] : [],
      sub_categories: values.sousCategories ? [values.sousCategories] : [],
      prices: [...values.price],
      brands: values.brand ? [values.brand] : [],
      offer: values.brand ? [values.brand] : [],
      sortBy: values.sortBy === "default" ? "" : values.sortBy,
      limit: pageCountProducts,
      offset: 0,
    };
    dispatch(getFiltredProducts(setProducts, params)).then((status) => {
      if (status === 200) {
        setPage(1);
      }
    });
  });

  return (
    <Card className="p-0 rounded-xl border-none">
      <CardHeader className="p-4 rounded-t-lg">
        <CardTitle className="font-semibold text-fluid-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="my-2">
          <p className="text-fluid-sm text-primary-text">{description}</p>
          <div className="my-4">
            <FormField
              control={control}
              name="price"
              render={({ field }) => (
                <FormItem className="flex flex-row space-x-4 w-full items-start space-y-0 rounded-md">
                  <FormControl>
                    <Slider
                      value={field.value}
                      max={prices?.max_price}
                      onValueChange={(newVal) =>
                        field.onChange(handlePricesChange(newVal))
                      }
                      step={1000}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none"></div>
                </FormItem>
              )}
            />
          </div>
          <div className="flex justify-between items-center flex-wrap">
            <p className="text-fluid-sm text-primary-text">
              {title}: {values.price[0]} -- {values.price[1]} DZD
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductFilterPrices;
