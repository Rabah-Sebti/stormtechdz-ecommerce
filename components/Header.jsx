import { Separator } from "@/components/ui/separator";
import Icon from "@/components/ui/icon";
import Image from "next/image";
import { Link } from "@/navigation";
import LocaleSwitcher from "./locales/LocaleSwitcher";
import dynamic from "next/dynamic";
import NavBarHorizontal from "./NavBarHorizontal";
import { getCategoriesData, getInfoData } from "@/utils/api";
import { getTranslations } from "next-intl/server";
import HomeNav from "./HomeNav";
import DropdownCategories from "@/sections/home/main/DropdownCategories";
import SearchDialog from "@/sections/home/main/SearchDialog";
const NavVerticalSheet = dynamic(() => import("./NavVerticalSheet"));
const CartButton = dynamic(() => import("./CartButton"), { ssr: false });

const NAV_CONFIG = [
  {
    name: "products",
    text: "Products",
    route: "/products",
  },
  {
    name: "about",
    text: "About us",
    route: "/about",
  },
  {
    name: "contact",
    text: "Contact us",
    route: "/contact",
  },
];
async function Header({ locale }) {
  const infos = await getInfoData(locale);
  const categories = await getCategoriesData(locale);
  const t = await getTranslations("Header");
  return (
    <>
      <nav className="hidden z-40 bg-[#1F2535] md:flex items-center justify-between gap-4 w-full py-2 px-10 md:px-16 xl:px-32">
        <div className="flex flex-row items-center gap-2 text-[#FFFFFF]">
          <div className="flex flex-row items-center gap-2">
            <span className="icon-box">
              <Icon name="Phone" size={14} />
            </span>
            <a
              href={`tel:${infos?.data?.phone}`}
              className="font-light text-sm"
            >
              <span>
                {t("callUs")}: {infos?.data?.phone}
              </span>
            </a>
          </div>
          <div className="hidden md:flex md:flex-row items-center gap-2">
            <span className="icon-box">
              <Icon name="Mail" size={14} />
            </span>
            <a
              href={`mailto:${infos?.data?.email}`}
              className="font-light text-sm"
            >
              <span>
                {t("email")}: {infos?.data?.email}
              </span>
            </a>
          </div>
        </div>
        <div className="flex flex-row gap-2 items-center text-[#FFFFFF]">
          <Link href={infos?.data?.facebook || ""}>
            <span className="icon-box ">
              <Icon name="Facebook" size={14} />
            </span>
          </Link>
          <Link href={infos?.data?.instagram || ""}>
            <span className="icon-box ">
              <Icon name="Instagram" size={14} />
            </span>
          </Link>
          <Link href={`${infos?.data?.whats_app || ""}`}>
            <span className="icon-box">
              <Icon name="MessageCircle" size={14} />
            </span>
          </Link>
          <LocaleSwitcher />
        </div>
      </nav>
      <header
        className="sticky top-0 z-40 w-full"
        style={{ backgroundColor: "#1F2535" }}
      >
        <Separator
          className="border-0 hidden md:block"
          style={{ backgroundColor: "#FFFFFF4D" }}
        />
        <div className="flex justify-between items-center gap-4 w-full py-6 px-4 md:px-16 xl:px-32">
          <div className="flex flex-row gap-1 items-center">
            <NavVerticalSheet data={categories} infos={infos} />
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-semibold md:text-base"
            >
              <Image
                src="/logo_lg.png"
                alt="logo"
                width={220}
                height={100}
                className="object-contain"
              />
            </Link>
          </div>
          <nav>
            <nav className="hidden flex-col gap-6 text-xl font-medium md:flex-row md:flex md:items-center md md:gap-5 md:text-sm lg:gap-6">
              <NavBarHorizontal navConfig={NAV_CONFIG} />
            </nav>
          </nav>
          <div className="flex items-center gap-2 space-x-2">
            <SearchDialog isMobile />
            <CartButton />
          </div>
        </div>
        <HomeNav>
          <DropdownCategories title={t("categories")} locale={locale} />
        </HomeNav>
      </header>
    </>
  );
}

export default Header;
