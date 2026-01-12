"use client";
import SearchDialog from "@/sections/home/main/SearchDialog";
import { useTranslations } from "next-intl";
import { usePathname } from "next/navigation";

function HomeNav({ children }) {
  const pathname = usePathname();
  const t = useTranslations("Index");
  const renderContent = (
    <nav
      className="hidden md:flex items-center justify-between gap-4 w-full px-4 md:px-16 xl:px-32 z-30 "
      style={{ backgroundColor: "#1F2535" }}
    >
      <div className="">{children}</div>
      <div className="w-full md:basis-3/4">
        <SearchDialog />
      </div>
    </nav>
  );
  if (pathname !== "/en" && pathname !== "/fr" && pathname !== "/ar") {
    return <></>;
  }
  return renderContent;
}

export default HomeNav;
