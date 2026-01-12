"use client";
import { Link } from "@/navigation";
import { Home, ShoppingBag, ShoppingBasket } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

function NavigationPages() {
  const currentPath = usePathname();
  const t = useTranslations("Cart");
  return (
    <div className="sticky block md:hidden bottom-0 bg-[#1F2535] text-white z-50">
      <nav>
        <ul className="list-none grid grid-cols-3 px-4 py-2">
          <li
            className={`flex flex-col items-center ${
              currentPath === "/en" ||
              currentPath === "/fr" ||
              currentPath === "/ar"
                ? "text-[#FD0000]"
                : "text-[#FFFFFF]"
            } transition-colors hover:text-[#FD0000]`}
          >
            <Link href="/">
              <Home />
            </Link>
            <p className="text-sm"> {t("home")}</p>
          </li>
          <li
            className={`flex flex-col items-center ${
              currentPath.includes("/products")
                ? "text-[#FD0000] "
                : "text-[#FFFFFF]"
            } transition-colors hover:text-[#FD0000]`}
          >
            <Link href="/products">
              <ShoppingBasket />
            </Link>
            <p className="text-sm">{t("products")}</p>
          </li>
          <li
            className={`flex flex-col items-center ${
              currentPath.includes("/cart")
                ? "text-[#FD0000]"
                : "text-[#FFFFFF]"
            } transition-colors hover:text-[#FD0000]`}
          >
            <Link
              href="/cart"
              className={`${
                currentPath.includes("/cart")
                  ? "text-[#FD0000]"
                  : "text-[#FFFFFF]"
              } transition-colors hover:text-[#FD0000]`}
            >
              <ShoppingBag />
            </Link>
            <p className="text-sm">{t("cart")}</p>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NavigationPages;
