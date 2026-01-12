"use client";
import { Button } from "./ui/button";
import { ShoppingCart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSelector } from "@/redux/store";

function CartButton() {
  const navigate = useRouter();
  const { checkout } = useSelector((state) => state.product);
  const { totalItems } = checkout;
  return (
    <Button
      variant="secondary"
      size="icon"
      className="rounded-full h-9 w-9 relative bg-primary text-[#FFFFFF] hover:bg-white hover:text-primary"
      onClick={() => navigate.push("/cart")}
    >
      <ShoppingCart className="h-6 w-6" />
      <span className="absolute -top-1 -right-2 h-5 w-5 rounded-full bg-white text-primary text-sm flex items-center justify-center">
        {totalItems}
      </span>
    </Button>
  );
}

export default CartButton;
