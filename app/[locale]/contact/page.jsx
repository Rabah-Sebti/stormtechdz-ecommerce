import { sendMessageContact } from "@/actions/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { HOST_URL } from "@/lib/constants";
import ContactHeader from "@/sections/home/contact/ContactHeader";
import ContactInfo from "@/sections/home/contact/ContactInfo";
import ContactMapApi from "@/sections/home/contact/ContactMapApi";
import { getContactData } from "@/utils/api";
import { getTranslations } from "next-intl/server";

export async function generateMetadata({ params }) {
  // read route params
  const { locale } = params;

  return {
    title: {
      template: "%s | Contact",
      default: "Contact",
    },
    description: "Contact Storm tech for any problem",

    alternates: {
      canonical: `${HOST_URL}/${locale}/contact`,
      languages: {
        "en-US": `${HOST_URL}/en/contact`, // English
        "fr-FR": `${HOST_URL}/fr/contact`, // French
        ar: `${HOST_URL}/ar/contact`, // Arabic
      },
    },
  };
}

async function ContactPage({ params: { locale } }) {
  const dataContact = await getContactData(locale);
  const t = await getTranslations("Contact");

  return (
    <>
      <div className="relative">
        <div className="mx-4 md:mx-16 xl:mx-32">
          <ContactHeader
            title={t("contactUs")}
            page={t("contactUs")}
            home={t("home")}
          />
          <div className="">
            <div className="grid grid-cols-12 mt-8 gap-4">
              <div className="col-span-12 md:col-span-6">
                <ContactInfo dataContact={dataContact} />
              </div>
              <div className="col-span-12 md:col-span-6">
                <p className="font-bold text-primary">{t("sendUsMessage")}</p>
                <form
                  action={sendMessageContact}
                  className="flex flex-col gap-4 max-w-md mt-4"
                >
                  <div>
                    <Label htmlFor="name">{t("fullname")}</Label>
                    <Input type="text" id="name" name="name" />
                  </div>

                  <div>
                    <Label htmlFor="email">{t("email")}</Label>
                    <Input type="text" id="email" name="email" />
                  </div>
                  <div>
                    <Label htmlFor="phone">{t("phone")}</Label>
                    <Input type="text" id="phone" name="phone" />
                  </div>
                  <div>
                    <Label htmlFor="subject">{t("subject")}</Label>

                    <Input type="text" id="subject" name="subject" />
                  </div>
                  <div>
                    <Label htmlFor="message">{t("message")}</Label>

                    <Textarea type="text" id="message" name="message" />
                  </div>
                  <div>
                    <Button type="submit">{t("sendMessage")}</Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
        <ContactMapApi
          lat={dataContact.data.latitude || 0}
          lng={dataContact.data.longitude || 0}
        />
      </div>
    </>
  );
}

export default ContactPage;
