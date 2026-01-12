import PropTypes from "prop-types";

import { getLocale } from "next-intl/server";
import Image from "next/image";
import Link from "next/link";
import { getLangDir } from "rtl-detect";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

ContactHeader.propTypes = {
  title: PropTypes.string,
  page: PropTypes.string,
  home: PropTypes.string,
};
async function ContactHeader({ title, page, home }) {
  const locale = await getLocale();
  const direction = getLangDir(locale);
  return (
    <div className="relative h-[170px] my-6">
      <Image
        className="object-cover rounded-lg w-full"
        src="/shop-header.png"
        alt="shop"
        sizes="100vw"
        fill
      />
      <div className="absolute top-[40%] w-full flex flex-col items-center justify-center gap-2">
        <p className=" text-white text-center w-full px-2 text-lg md:text-2xl xl:text-4xl font-bold">
          {title}
        </p>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link className="text-white" href="/">
                  {home}
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator direction={direction} />

            <BreadcrumbItem>
              <BreadcrumbPage className="text-primary">{page}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </div>
  );
}

export default ContactHeader;
