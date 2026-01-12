"use client";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "./ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "@/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Separator } from "./ui/separator";
import NavVerticalFilters from "./NavVerticalFilters";
import { ScrollArea } from "./ui/scroll-area";
import { useTranslations } from "next-intl";
import Icon from "./ui/icon";

const NAV_CONFIG = [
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

function NavVerticalSheet({ data, infos }) {
  const t = useTranslations("Footer");
  const currentPath = usePathname();
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          size="icon"
          className="group h-5 w-5 shrink-0 md:hidden px-0 group rounded-sm transition-colors bg-inherit border-none text-[#FFFFFF] hover:bg-inherit hover:text-white"
        >
          <Menu className="h-5 w-5 group-hover:text-primary" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="bg-[#1F2535]">
        <SheetHeader>
          <SheetTitle className="sr-only p-0">
            Navigation and filters
          </SheetTitle>
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <Image
              src="/logo_lg.png"
              alt="logo"
              width={158}
              height={22}
              className="object-cover"
            />
          </Link>
          <Separator
            className="border-0"
            style={{ backgroundColor: "#FFFFFF4D" }}
          />
        </SheetHeader>
        <ScrollArea className="h-[90vh]">
          <nav className="grid gap-6 text-lg font-medium">
            <NavVerticalFilters data={data.data} />
            <Separator
              className="border-0"
              style={{ backgroundColor: "#FFFFFF4D" }}
            />
            {NAV_CONFIG.map((element, index) => (
              <Link
                key={index}
                href={element.route}
                className={`${
                  currentPath.includes(element.route)
                    ? "text-primary underline"
                    : "text-muted-foreground"
                } text-sm transition-colors text-white hover:text-primary`}
              >
                {element.text}
              </Link>
            ))}
          </nav>
          <div className="flex flex-col gap-2 mt-4">
            <div className="flex flex-row items-center gap-2">
              <span className="icon-box">
                <Icon name="Mail" size={14} />
              </span>
              <a
                href={`mailto:${infos?.data?.email}`}
                className="font-light text-sm"
              >
                <span className="text-gray-300">{infos?.data?.email}</span>
              </a>
            </div>
            <div className="flex flex-row items-center gap-2">
              <span className="icon-box">
                <Icon name="Phone" size={14} />
              </span>
              <a
                href={`tel:${infos?.data?.phone}`}
                className="font-light text-sm"
              >
                <span className="text-gray-300">{infos?.data?.phone}</span>
              </a>
            </div>
            <div className="flex flex-row gap-2 items-center text-[#FFFFFF]">
              <p className="text-sm">{t("socialNetworks")}</p>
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
            </div>
          </div>
        </ScrollArea>
        <SheetPrimitive.Close className="absolute right-8 top-4 text-white rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-secondary">
          <X className="h-4 w-4" />
          <span className="sr-only">Close</span>
        </SheetPrimitive.Close>
      </SheetContent>
    </Sheet>
  );
}

export default NavVerticalSheet;
