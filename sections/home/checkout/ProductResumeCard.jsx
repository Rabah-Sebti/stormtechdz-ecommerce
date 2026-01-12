"use client";
import PropTypes from "prop-types";
import RHFRadioGroup from "@/components/hook-form/RHFRadioGroup";
import { Separator } from "@/components/ui/separator";
import { getCart } from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect } from "react";
import { useFormContext } from "react-hook-form";

ProductResumeCard.propTypes = {
  paymentData: PropTypes.object,
};

function ProductResumeCard({ paymentData }) {
  const t = useTranslations("Checkout");
  const dispatch = useDispatch();
  const { watch } = useFormContext();
  const values = watch();
  const { checkout } = useSelector((state) => state.product);
  const { products, discountProducts, subtotalProducts } = checkout;
  useEffect(() => {
    dispatch(getCart({ products }));
  }, [dispatch, products]);
  return (
    <div className="mt-2 p-4 rounded-lg border">
      <div>
        <div className="flex flex-col">
          {products.map((item, index) => (
            <div key={index}>
              <div className="w-full flex items-center  shadow-none border-none rounded-lg">
                <div className="flex flex-row items-center space-x-4">
                  <Image
                    src={
                      item.media_urls.images.length > 0
                        ? item.media_urls.images[0]
                        : "/default_image.png"
                    }
                    width={80}
                    height={80}
                    className="rounded object-contain"
                    alt="product"
                  />
                  <div>
                    <p className="font-medium text-fluid-lg line-clamp-1 ">
                      {item.name}
                    </p>
                    <p className="text-fluid-sm flex flex-row gap-1 text-slate-500 line-clamp-1">
                      Options:
                      {item.options.map((option, index) => (
                        <span key={index}>{option.name}</span>
                      ))}
                    </p>
                  </div>
                </div>
                <div className="flex flex-row w-[25%] ml-auto">
                  <p className="font-bold">X{item.quantity}</p>
                  <p className="font-bold ml-auto">{item.price} DZD</p>
                </div>
              </div>
              <Separator className="border my-4" />
            </div>
          ))}
          <div className="w-full flex justify-between">
            <p className="font-bold text-fluid-lg">{t("total")}</p>
            <p className="font-bold ">
              {subtotalProducts - discountProducts} DZD
            </p>
          </div>
          <Separator className="border my-4" />

          <div dir="ltr" className="w-full">
            <RHFRadioGroup
              name="payment"
              options={[
                {
                  label: t("paymentOnDelivery"),
                  value: "cash_on_delivery",
                },
                {
                  label: t("PaymentByCCP"),
                  value: "ccp_payment",
                },
              ]}
            />
          </div>
          {values.payment === "ccp_payment" && (
            <div className="mt-2 ">
              <p className="text-fluid">{t("paymentInformation")}</p>
              <div className="ml-6 mt-2">
                <p className="text-fluid-sm">
                  <span className="font-medium">{t("accountName")}: </span>
                  {paymentData?.ccp_account_name}
                </p>
                <p className="text-fluid-sm">
                  <span className="font-medium">{t("accountNumber")}: </span>
                  {paymentData?.ccp_account_number}
                </p>
                <p className="text-fluid-sm">
                  <span className="font-medium">{t("accountkey")}: </span>
                  {paymentData?.ccp_account_key}
                </p>
                <p className="text-fluid-sm">
                  <span className="font-medium">{t("rip")}: </span>
                  {paymentData?.rip}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductResumeCard;
