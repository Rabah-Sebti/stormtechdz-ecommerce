import { getTranslations } from "next-intl/server";
import AboutWhyChoiceCard from "./AboutWhyChoiceCard";

async function AboutWhyChoiceList() {
  const t = await getTranslations("About");
  const dataAbout = {
    data: {
      about_point_1: "shippingAndReturns",
      about_point_2: "secureShopping",
      about_point_3: "goodProducts",
      about_point_4: "goodPricing",
    },
  };
  return (
    <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 mt-10 gap-6 py-4">
      <AboutWhyChoiceCard
        description={t(`${dataAbout.data?.about_point_1}`)}
        index={0}
      />
      <AboutWhyChoiceCard
        description={t(`${dataAbout.data?.about_point_2}`)}
        index={1}
      />
      <AboutWhyChoiceCard
        description={t(`${dataAbout.data?.about_point_3}`)}
        index={2}
      />
      <AboutWhyChoiceCard
        description={t(`${dataAbout.data?.about_point_4}`)}
        index={3}
      />
    </div>
  );
}

export default AboutWhyChoiceList;
