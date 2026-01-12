import PropTypes from "prop-types";

import { getTranslations } from "next-intl/server";
import Image from "next/image";

ContactInfo.propTypes = {
  dataContact: PropTypes.object,
};

async function ContactInfo({ dataContact }) {
  const t = await getTranslations("Contact");

  const phones = dataContact?.data.phones.split(",");
  return (
    <div className="min-h-[320px]">
      <div className="flex flex-col">
        <div className="flex flex-col lg:flex-row gap-6 ">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-1 ">
              <p className="font-bold text-primary">{t("contactUs")}</p>
              <p className="">{dataContact.data?.emails}</p>
            </div>

            <div className=" gap-2 flex flex-col">
              <p className="font-bold text-primary">{t("callUs")}</p>
              <div className="flex flex-row space-x-1">
                <p className="">{t("mob")}: </p>
                <div>
                  {phones.map((item, index) => (
                    <p key={index}>{item}</p>
                  ))}
                </div>
              </div>
            </div>
            <div className=" gap-1 flex flex-col">
              <p className="font-bold text-primary">{t("visitUs")}</p>
              <p className="">{dataContact.data?.address}</p>
            </div>
          </div>
        </div>
        <div className="mt-4">
          <p className="py-1 font-bold text-center text-primary">
            Storm Tech {t("onSocialNetworks")}
          </p>
          <div className="flex items-center justify-center gap-2 mt-2">
            {dataContact.data?.facebook && (
              <a href={dataContact.data?.facebook} target="blank">
                <div className="w-[36px] h-[36px] border-2 border-primary-text rounded-full flex items-center justify-center">
                  <Image
                    src="/assets/socials/facebook-icon.svg"
                    alt="fa"
                    className="object-cover"
                    width={14}
                    height={14}
                  />
                </div>
              </a>
            )}
            {dataContact.data?.instagram && (
              <a href={dataContact.data?.instagram} target="blank">
                <div className="w-[36px] h-[36px] border-2 border-primary-text rounded-full flex items-center justify-center">
                  <Image
                    src="/assets/socials/instagram-icon.svg"
                    alt="fa"
                    width={20}
                    height={20}
                  />
                </div>
              </a>
            )}
            {dataContact.data?.telegram && (
              <a href={dataContact.data?.telegram} target="blank">
                <div className="w-[36px] h-[36px] border-2 border-primary-text rounded-full flex items-center justify-center">
                  <Image
                    src="/assets/socials/youtube-icon.svg"
                    alt="fa"
                    width={22}
                    height={22}
                  />
                </div>
              </a>
            )}
            {dataContact.data?.whats_app && (
              <div className="w-[36px] h-[36px] border-2 border-primary-text rounded-full flex items-center justify-center">
                <Image
                  src="/assets/socials/whatsUp-icon.svg"
                  alt="fa"
                  width={22}
                  height={22}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactInfo;
