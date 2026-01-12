"use client";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getLangDir } from "rtl-detect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Icon from "@/components/ui/icon";
import { getCart } from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";

function ProductCheckoutCard() {
  const t = useTranslations("Cart");
  const locale = useLocale();
  const dir = getLangDir(locale);
  const { checkout } = useSelector((state) => state.product);
  const { products, subtotalProducts, discountProducts, totalItems } = checkout;
  const dispatch = useDispatch();
  const navigate = useRouter();
  useEffect(() => {
    dispatch(getCart({ products }));
  }, [dispatch, products]);
  return (
    <Card className="shadow-none border">
      <CardHeader>
        <CardTitle>
          <div className="flex justify-between items-center">
            <p className="font-medium text-fluid-lg">{t("yourPurchase")}</p>
            <p className="font-medium text-fluid-lg opacity-70">
              {totalItems} {t("products")}
            </p>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-8">
          <div className="w-full flex justify-between text-fluid-sm">
            <p className="font-medium">{t("subTotal")}</p>
            <p className="font-medium">{subtotalProducts} DZD</p>
          </div>
          <div className="w-full flex justify-between text-fluid-sm">
            <p className="font-medium">{t("tax")}</p>
            <p className="font-medium">0 DZD</p>
          </div>
          {discountProducts !== 0 && (
            <div className="w-full flex justify-between text-fluid-sm">
              <p className="font-medium">{t("discount")}</p>
              <p className="font-medium">-{discountProducts} DZD</p>
            </div>
          )}
          <div className="w-full flex justify-between text-fluid-sm">
            <p className="font-medium">{t("total")}</p>
            <p className="font-medium">
              {subtotalProducts - discountProducts} DZD
            </p>
          </div>
          <div className="flex justify-end">
            <Button
              onClick={() => navigate.push("/checkout")}
              className="flex items-center gap-2"
              disabled={products.length === 0}
            >
              <Icon name="ShoppingCart" size={22} color="white" />
              <p className="text-white text-fluid-sm">{t("checkout")}</p>
              <Icon
                name={dir === "ltr" ? "MoveRight" : "MoveLeft"}
                size={22}
                color="white"
              />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductCheckoutCard;
