import { getTranslations } from "next-intl/server";
import Image from "next/image";
import AboutWhyChoiceList from "@/sections/home/about/AboutWhyChoiceList";
import ContactHeader from "@/sections/home/contact/ContactHeader";
import { getAboutData } from "@/utils/api";
import { HOST_URL } from "@/lib/constants";

export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | About",
      default: "About",
    },
    description: "About Storm teck services",
    alternates: {
      canonical: `${HOST_URL}/${locale}/about`,
      languages: {
        "en-US": `${HOST_URL}/en/about`, // English
        "fr-FR": `${HOST_URL}/fr/about`, // French
        ar: `${HOST_URL}/ar/about`, // Arabic
      },
    },
  };
}

async function ContactPage({ params: { locale } }) {
  const aboutData = await getAboutData(locale);
  const t = await getTranslations("About");
  return (
    <>
      <div className="mx-4 md:mx-16 xl:mx-32 relative mb-10">
        <ContactHeader title={t("about")} page={t("about")} home={t("home")} />
        <div className="">
          <div className="grid grid-cols-12 my-8 gap-6">
            <div className="col-span-12 md:col-span-7">
              <p className="text-fluid-xl text-primary">{t("welcomeToShop")}</p>
              <p
                className="mt-2"
                dangerouslySetInnerHTML={{
                  __html: aboutData.data.about_description,
                }}
              ></p>
            </div>
            <div className="relative h-[300px] col-span-12 md:col-span-5">
              <Image
                src={aboutData.data.image || "/about-img.png"}
                alt="about"
                sizes="100vw"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
          <section className="mt-14">
            <h3 className="text-center text-primary font-medium text-fluid-2xl">
              {t("whyChooseUs")}
            </h3>
            <AboutWhyChoiceList />
          </section>
        </div>
      </div>
    </>
  );
}

export default ContactPage;
