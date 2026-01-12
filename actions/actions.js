"use server";
export const sendMessageContact = async (formData) => {
  try {
    const rawFormData = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      subject: formData.get("subject"),
      message: formData.get("message"),
    };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_HOST_API_KEY}/send_message`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          // "x-api-key": process.env.API_KEY,
          "Accept-Language": "en",
          Accept: "application/json",

          Authorization: `${process.env.NEXT_PUBLIC_API_KEY}`,
        },
        body: JSON.stringify(rawFormData),
      }
    );
    if (!res.ok) {
      throw new Error("error in post message contact");
    }
    const result = await res.json();
  } catch (error) {
    console.log("error send message contact", error);
  }
};
