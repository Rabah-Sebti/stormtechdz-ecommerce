"use client";
import PropTypes from "prop-types";

import * as SheetPrimitive from "@radix-ui/react-dialog";

import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import ProductFilterCategories from "./ProductFilterCategories";
import ProductFilterPrices from "./ProductFilterPrices";
import ProductFilterBrands from "./ProductFilterBrands";
import ProductFilterOffers from "./ProductFilterOffers";
import { useTranslations } from "next-intl";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

ProductFilterDrawer.propTypes = {
  open: PropTypes.bool,
  onClose: PropTypes.func,
  isDefault: PropTypes.bool,
  reset: PropTypes.func,
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  filters: PropTypes.array,
  setFilters: PropTypes.func,
};

function ProductFilterDrawer({
  open,
  onClose,
  isDefault,
  reset,
  setProducts,
  setPage,
  filters,
  setFilters,
}) {
  const t = useTranslations("products");
  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent
        side="right"
        className="w-[320px] block md:fidden bg-[#FAFAFA] "
      >
        <SheetHeader>
          <SheetTitle className="text-center">Filter</SheetTitle>
        </SheetHeader>
        <ScrollArea className="w-full rounded-md h-[80vh]">
          <div className="mt-4 mx-2">
            <div className="h-10 flex items-center justify-start">
              <p className="text-fluid-lg text-primary-text font-medium">
                {t("shopBy")}
              </p>
            </div>
            {!isDefault && (
              <div className="mt-4">
                <Card className="p-0 rounded-xl mt-2 border-none bg-red-100">
                  <CardHeader className="p-4 rounded-t-lg">
                    <CardTitle className="font-semibold text-fluid-lg">
                      Now Shopping By
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="my-2">
                      {filters.map((item, index) => (
                        <p
                          key={index}
                          className="text-fluid-sm text-primary-text"
                        >
                          {t(`${item.label}`)}: {item.value}
                        </p>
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
            <div className="mt-4 pt-2">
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
        </ScrollArea>
        <SheetPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetContent>
    </Sheet>
  );
}

export default ProductFilterDrawer;
