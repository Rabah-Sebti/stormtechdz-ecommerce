"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

function CartEmpty() {
  const navigate = useRouter();
  const t = useTranslations("Checkout");
  return (
    <div className=" flex flex-col items-center justify-center gap-4">
      <Image
        src="/assets/errors/empty-cart.png"
        alt="cartEmpty"
        width={160}
        height={160}
      />
      <p className="text-fluid-xl md:text-fluid-4xl font-bold text-primary">
        {t("cartEmpty")}
      </p>
      <p className="text-fluid-lg w-1/2 text-center">{t("msgCartEmpty")}</p>
      <Button
        className="text-fluid-lg bg-primary text-white hover:bg-primary/90"
        onClick={() => navigate.push("/products")}
      >
        {t("explore")}
      </Button>
    </div>
  );
}

export default CartEmpty;
