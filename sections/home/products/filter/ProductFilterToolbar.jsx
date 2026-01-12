"use client";
import PropTypes from "prop-types";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ProductFilterCategories from "./ProductFilterCategories";
import ProductFilterBrands from "./ProductFilterBrands";
import ProductFilterOffers from "./ProductFilterOffers";
import ProductFilterPrices from "./ProductFilterPrices";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

ProductFilterToobar.propTypes = {
  isDefault: PropTypes.bool,
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  reset: PropTypes.func,
  filters: PropTypes.array,
  setFilters: PropTypes.func,
};
function ProductFilterToobar({
  isDefault,
  setProducts,
  setPage,
  reset,
  filters,
  setFilters,
}) {
  const t = useTranslations("products");
  const getFilterPriorityIndex = (filter) => {
    const ids = ["CATEGORY", "SUB_CATEGORY", "PRICE", "BRAND", "OFFER"];
    return ids.indexOf(filter);
  };

  const compareObjects = (obj1, obj2) => {
    const comparison =
      getFilterPriorityIndex(obj1.id) - getFilterPriorityIndex(obj2.id);
    if (comparison !== 0) {
      return comparison;
    }
    return 0;
  };
  const orderFilters = (array) => {
    return array.sort(compareObjects);
  };
  const orderingFilters = orderFilters(filters);
  return (
    <div className="z-10">
      <div className="h-10 flex items-center justify-start">
        <p className="text-fluid-lg text-primary-text font-medium">
          {t("shopBy")}
        </p>
      </div>
      {!isDefault && (
        <div className="mt-6">
          <Card className="p-0 rounded-xl mt-2 border-none bg-red-100 w-full">
            <CardHeader className="p-4 rounded-t-lg">
              <CardTitle className="font-semibold text-fluid-lg">
                {t("nowShopBy")}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="my-2">
                {orderingFilters.map((item, index) => (
                  <div key={index} className="flex">
                    <p className="text-fluid-sm text-primary-text ">
                      {t(`${item.label}`)}: {item.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="flex justify-end">
                <Button
                  type="button"
                  className="bg-[#1F2535] hover:bg-[#1F2535]/90 text-white "
                  onClick={reset}
                >
                  {t("clearFilter")}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
      <div className="mt-6 pt-2">
        <ProductFilterCategories
          setPage={setPage}
          setProducts={setProducts}
          title={t("categories")}
          setFilters={setFilters}
        />
      </div>
      <div className="mt-4">
        <ProductFilterPrices
          setProducts={setProducts}
          setPage={setPage}
          title={t("price")}
          description={t("priceText")}
          setFilters={setFilters}
        />
      </div>
      <div className="mt-4">
        <ProductFilterBrands
          setProducts={setProducts}
          setPage={setPage}
          title={t("brand")}
          setFilters={setFilters}
        />
      </div>
      <div className="mt-4">
        <ProductFilterOffers
          setProducts={setProducts}
          setPage={setPage}
          title={t("offers")}
          setFilters={setFilters}
        />
      </div>
    </div>
  );
}

export default ProductFilterToobar;
