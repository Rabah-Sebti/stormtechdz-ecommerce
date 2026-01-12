"use client";
import { useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  decreaseQuantity,
  deleteCart,
  getCart,
  increaseQuantity,
} from "@/redux/slices/product";
import { useDispatch, useSelector } from "@/redux/store";
import CartProductItem from "./CartProductItem";

function ProductPanierCard() {
  const { checkout } = useSelector((state) => state.product);
  const { products } = checkout;
  const dispatch = useDispatch();
  const handleDeleteProduct = (id) => {
    dispatch(deleteCart(id));
  };
  const handleIncreaseProduct = (id) => {
    dispatch(increaseQuantity(id));
  };
  const handleDecreaseProduct = (id) => {
    dispatch(decreaseQuantity(id));
  };

  useEffect(() => {
    dispatch(getCart({ products }));
  }, [dispatch, products]);
  return (
    <Card className="border-none shadow-none">
      <CardContent className="flex flex-col gap-10 p-0">
        {products.map((item, index) => (
          <CartProductItem
            key={index}
            item={item}
            onDelete={() => handleDeleteProduct(item.id)}
            onIncrease={() => handleIncreaseProduct(item.id)}
            onDecrease={() => handleDecreaseProduct(item.id)}
          />
        ))}
      </CardContent>
    </Card>
  );
}

export default ProductPanierCard;
