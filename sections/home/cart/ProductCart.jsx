"use client";
import ProductPanierCard from "./ProductPanierCard";
import ProductCheckoutCard from "./ProductCheckoutCard";
import { useSelector } from "@/redux/store";
import CartEmpty from "@/components/not-found/CartEmpty";
import { isArray } from "lodash";

function ProductCart() {
  const { checkout } = useSelector((state) => state.product);

  const { products } = checkout;
  return (
    <div className="grid grid-cols-12 gap-4 py-10 ">
      {isArray(products) && products.length > 0 ? (
        <>
          <div className="col-span-12 lg:col-span-7">
            <ProductPanierCard />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <ProductCheckoutCard />
          </div>
        </>
      ) : (
        <div className="col-span-12">
          <CartEmpty />
        </div>
      )}
    </div>
  );
}

export default ProductCart;
