"use client";
import PropTypes from "prop-types";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pageCountProducts } from "@/config";
import { getFiltredProducts } from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useFormContext } from "react-hook-form";

ProductFilterOffers.propTypes = {
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  title: PropTypes.string,
  setFilters: PropTypes.func,
};

function ProductFilterOffers({ setProducts, setPage, title, setFilters }) {
  const [openOffers, setOpenOffers] = useState(false);
  const dispatch = useDispatch();
  const { offers } = useSelector((state) => state.product);
  let transformedOffers = [];
  if (offers) {
    transformedOffers = Object.keys(offers).map((key) => ({
      label: offers[key],
      value: key,
    }));
  }
  const { setValue, watch } = useFormContext();
  const values = watch();

  const handleOfferClick = (offerItem) => {
    const { value, label } = offerItem;
    setValue("offer", value);
    const filter = {
      id: "OFFER",

      label: "offer",
      value: label,
    };
    setFilters((prev) => {
      const newFilters = prev.filter(
        (filterItem) => filterItem.label !== "Offer"
      );
      return [...newFilters, filter];
    });
    const params = {
      categories: [values.categories],
      sub_categories: values.sousCategories ? [values.sousCategories] : [],
      brands: values.brand ? [values.brand] : [],
      offer: [value],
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
          {openOffers ? (
            <Minus
              onClick={() => setOpenOffers(false)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          ) : (
            <Plus
              onClick={() => setOpenOffers(true)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          )}
        </CardTitle>
      </CardHeader>
      {openOffers && (
        <CardContent>
          <ul className="my-2">
            {transformedOffers.map((offer, index) => (
              <li
                key={index}
                style={{
                  animation: `fadeIn 0.5s linear ${0.05 * (index + 1)}s both`,
                }}
              >
                <p
                  className={`text-fluid-sm p-1 hover:bg-primary/10 rounded cursor-pointer ${
                    values.offer === offer.value
                      ? "text-primary"
                      : "text-primary-text"
                  }`}
                  onClick={() => handleOfferClick(offer)}
                >
                  {offer.label}
                </p>
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  );
}

export default ProductFilterOffers;
