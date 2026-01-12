"use client";
import { Link } from "@/navigation";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

function NavBarHorizontal({ navConfig }) {
  const currentPath = usePathname();
  const t = useTranslations("Header");

  return (
    <>
      <Link
        href="/"
        className={`${
          currentPath === "/en" ||
          currentPath === "/fr" ||
          currentPath === "/ar"
            ? "text-[#FD0000] border-b border-[#FD0000]"
            : "text-[#FFFFFF]"
        } p-3 transition-colors hover:text-[#FD0000]`}
      >
        {t("home")}
      </Link>
      {navConfig.map((element, index) => (
        <Link
          key={index}
          href={element.route}
          className={`${
            currentPath.includes(element.route)
              ? "text-[#FD0000] border-b border-[#FD0000]"
              : "text-[#FFFFFF]"
          } p-3 transition-colors hover:text-[#FD0000]`}
        >
          {t(`${element.name}`)}
        </Link>
      ))}
    </>
  );
}

export default NavBarHorizontal;
