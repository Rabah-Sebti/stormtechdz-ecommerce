import { Separator } from "@/components/ui/separator";
import { getInfoData } from "@/utils/api";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";

export const items = [
  {
    title: "extras",
    links: [
      { title: "about", url: "/about" },
      { title: "generalesTerms", url: "/" },
      { title: "privacy", url: "/" },
    ],
  },
  {
    title: "discuss",
    links: [
      { title: "contact", url: "/contact" },
      { title: "support", url: "/" },
    ],
  },
  {
    title: "socialNetworks",
    links: [
      { title: "facebook", url: "/" },
      { title: "instagram", url: "/" },
      { title: "whatsUp", url: "/" },
    ],
  },
];

async function Footer({ locale }) {
  const infos = await getInfoData(locale);
  const t = await getTranslations("Footer");
  return (
    <footer
      style={{ backgroundColor: "#1F2535" }}
      className="px-10 md:px-16 xl:px:32 text-xs flex flex-col bg-primary border-t border-gray-500 z-50"
    >
      <div className="flex max-md:flex-col justify-between py-10 px-6">
        <div className="flex flex-col gap-6 w-1/3">
          <Image
            src="/logo_lg.png"
            alt="logo"
            width={300}
            height={120}
            className="object-contain"
          />
          <p className="text-gray-100">{infos.data.description}</p>
        </div>
        <div className="w-full flex-1 max-md:mt-10 gap-20 flex-wrap flex md:justify-end">
          {items.map((item, index) => (
            <div className="" key={index}>
              <div className=" min-w-[170px] gap-6 flex flex-col">
                <p className="text-white font-bold uppercase">
                  {t(`${item.title}`)}
                </p>
                {item.links.map((item, index) => (
                  <Link
                    className="text-gray-100 "
                    key={index}
                    href={item.url || ""}
                  >
                    {t(`${item.title}`)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <Separator
        className="border-0"
        style={{ backgroundColor: "#FFFFFF4D" }}
      />
      <p className="py-3 text-gray-100 font-light text-center">
        &copy; 2024. {t("allRights")}
      </p>
    </footer>
  );
}

export default Footer;
