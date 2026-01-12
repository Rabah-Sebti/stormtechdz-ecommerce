"use client";
import PropTypes from "prop-types";
import React, { useState } from "react";
import { Check, MinusCircle, PlusCircle, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { addProductToCart } from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";
import { sum } from "lodash";
import { useTranslations } from "next-intl";
import { useToast } from "@/components/ui/use-toast";

ProductDetailsActions.propTypes = {
  product: PropTypes.object,
};
function ProductDetailsActions({ product }) {
  const { price } = product;
  const { toast } = useToast();
  const t = useTranslations("products");
  const { productOptions } = useSelector((state) => state.product);
  const validateSelections = () => {
    return product?.product_options.every((option) => {
      const selected = productOptions[option.name];
      const selectedCount = selected ? selected.length : 0; // Assuming one option per category is selected
      return (
        selectedCount >= option.min_choice && selectedCount <= option.max_choice
      );
    });
  };
  const newOptions = Object.values(productOptions).flat();
  let optionsId = "";
  const optionIds = newOptions.map((option) => option.option_id);
  optionIds.unshift(product.id);
  const concatenatedIds = optionIds.join("#");
  const totalPriceAdded = sum(newOptions.map((product) => product.price));
  const newPrice = totalPriceAdded + price;
  const isDisabled = !validateSelections();
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();
  const handleAddToPanier = () => {
    const newProduct = {
      ...product,
      product_id: product.id,
      id: concatenatedIds,
      price: newPrice,
      options: newOptions,
      quantity,
    };
    dispatch(addProductToCart(newProduct));
    toast({
      title: "Product added to panier",
      icon: <Check color="green" size={18} />,
    });
  };
  return (
    <div className="mt-4 flex flex-row items-center gap-2 w-full">
      <div className="flex items-center justify-center select-none w-[40%] h-[40px] border rounded">
        <p className="text-sm text-wrap ">{t("quantity")}</p>
        <Button
          className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
          onClick={() => setQuantity((prev) => prev - 1)}
          disabled={quantity <= 1}
        >
          <MinusCircle size={18} className="text-black" />
        </Button>
        <p className="mx-1 text-sm ">{quantity}</p>
        <Button
          className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
          onClick={() => setQuantity((prev) => prev + 1)}
        >
          <PlusCircle size={18} className="text-black" />
        </Button>
      </div>
      <Button
        variant="outline"
        className="flex justifycenter items-center gap-2 text-primary border-primary rounded w-[60%] h-[40px] hover:bg-primary hover:text-white"
        onClick={handleAddToPanier}
        disabled={isDisabled}
      >
        <ShoppingCart className="mr-2" />
        {t("addToCart")}
      </Button>
    </div>
  );
}

export default ProductDetailsActions;
