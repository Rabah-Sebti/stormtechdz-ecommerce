"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";

function DataNotFound() {
  const t = useTranslations("Checkout");
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <Image
        src="/assets/errors/empty-data.png"
        alt="404"
        width={160}
        height={160}
      />
      <p className="text-fluid-4xl font-bold text-primary">
        {t("noResultsFound")}
      </p>
      <p className="text-fluid-lg w-1/2 text-center">{t("msgNoResult")}</p>
    </div>
  );
}

export default DataNotFound;
