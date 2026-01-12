"use client";
import PropTypes from "prop-types";
import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form } from "@/components/ui/form";
import { RHFTextField } from "@/components/hook-form";
import ProductResumeCard from "./ProductResumeCard";
import { Checkbox } from "@/components/ui/checkbox";
import LoadingButton from "@/components/ui/loading-button";
import Icon from "@/components/ui/icon";
import { useDispatch, useSelector } from "@/redux/store";
import { useRouter } from "next/navigation";
import { Check, XCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import RHFTextArea from "@/components/hook-form/RHFTextArea";
import { postCheckoutProducts } from "@/redux/slices/product";
import { useLocale, useTranslations } from "next-intl";
import RHFSelect from "@/components/hook-form/RHFSelect";
import { communes, wilaya } from "@/utils/mock-data";
import { isEmpty } from "lodash";
import { getLangDir } from "rtl-detect";

const formSchema = z.object({
  first_name: z.string().min(2, {
    message: "Firstname required.",
  }),
  last_name: z.string().min(2, {
    message: "Lastname required.",
  }),
  email_address: z.string().min(2, {
    message: "Email address required.",
  }),

  phone_number: z.string().min(2, {
    message: "Phone number required.",
  }),
  state: z
    .object({
      label: z.string().min(1, { message: "State label is required" }),
      value: z.string().min(1, { message: "State value is required" }),
    })
    .refine((data) => data.label && data.value !== "", {
      message: "State is required",
      path: ["state"],
    }),
  city: z
    .object({
      label: z.string().min(1, { message: "State label is required" }),
      value: z.string().min(1, { message: "State value is required" }),
    })
    .refine((data) => data.label && data.value !== "", {
      message: "City is required",
      path: ["city"],
    }),
  address: z.string().min(2, {
    message: "Address required.",
  }),
  notes: z.string().optional(),
  payment: z.enum(["cash_on_delivery", "ccp_payment"], {
    message: "You need to select a paiement method.",
  }),
});

CheckoutProductForm.propTypes = {
  paymentData: PropTypes.object,
};

function CheckoutProductForm({ paymentData }) {
  const t = useTranslations("Checkout");
  const locale = useLocale();
  const dir = getLangDir(locale);
  const [check, setCheck] = useState(false);
  const [paiement, setPaiement] = useState("");

  const { checkout, isLoading } = useSelector((state) => state.product);
  const { products, discountProducts } = checkout;
  const dispatch = useDispatch();
  const router = useRouter();
  const { toast } = useToast();
  const transformedWilaya = wilaya.map((item) => ({
    value: item.id,
    label: dir === "ltr" ? item.name : item.ar_name,
  }));
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email_address: "",
      phone_number: "",
      state: {
        label: "",
        value: "",
      },
      city: {
        label: "",
        value: "",
      },
      address: "",
      notes: "",
      payment: "",
    },
  });
  const {
    watch,
    formState: { errors },
  } = form;
  const values = watch();
  const errorCity = errors?.city;
  const errorState = errors?.state;

  const filtredCommunes = communes
    .filter((commune) => commune.wilaya_id === values.state?.value)
    .map((item) => ({
      label: dir === "ltr" ? item.name : item.ar_name,
      value: item.id,
    }));
  const updatedData = products.map((item) => {
    const updatedOptions = item.options.map(({ name, ...rest }) => rest);
    return { ...item, options: updatedOptions };
  });
  const onSubmit = async (data) => {
    try {
      const transformedProducts = updatedData.map((product) => ({
        product_id: product.product_id,
        quantity: product.quantity,
        options: product.options,
      }));
      const newData = {
        // coupon_id: couponProductData?.id,
        name: `${data.first_name} ${data.last_name}`,
        email: data.email_address,
        phone: data.phone_number,
        delivery_address: {
          state: data.state.label,
          city: data.city.label,
          address: data.address,
        },
        payment_method: data?.payment,
        products: transformedProducts,
      };
      dispatch(postCheckoutProducts(newData)).then((response) => {
        if (response.status === 200) {
          toast({
            title: response.data.message,
            icon: <Check color="green" size={18} />,
          });
          router.push("/products");
        } else {
          toast({
            title: response.data.message,
            icon: <XCircle color="red" size={18} />,
          });
        }
      });
    } catch (error) {
      console.log("error in store order", error);
      toast({
        title: error.message,
        icon: <XCircle color="red" size={18} />,
      });
    }
  };
  const validateState = (value) => {
    if (isEmpty(value)) {
      return "Le champ State est obligatoire";
    }
    return true;
  };
  return (
    <Form {...form}>
      <form
        className="flex flex-col gap-4 w-full mt-4"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="">
            <RHFTextField name="first_name" label={t("firstName")} />
          </div>
          <div className="">
            <RHFTextField name="last_name" label={t("lastName")} />
          </div>
          <div>
            <RHFTextField name="email_address" label={t("email")} />
          </div>
          <div>
            <RHFTextField name="phone_number" label={t("phone")} />
          </div>
          <div>
            {/* <RHFTextField name="state" label={t("area")} /> */}
            <RHFSelect
              name="state"
              placeholder={t("selectArea")}
              options={transformedWilaya}
              label={t("area")}
              noDataPlaceholder={t("noResultsFound")}
              validateFunction={validateState}
              errorValidation={
                errorState ? (
                  <p className="text-sm font-medium text-destructive">
                    {errorState.label.message}
                  </p>
                ) : null
              }
            />
          </div>
          <div>
            <RHFSelect
              name="city"
              placeholder={t("selectCity")}
              options={filtredCommunes}
              label={t("city")}
              noDataPlaceholder={t("noResultsFound")}
              validateFunction={validateState}
              errorValidation={
                errorCity ? <p>{errorCity.label.message}</p> : null
              }
            />
          </div>
        </div>

        <div>
          <RHFTextField name="address" label={t("address")} />
        </div>
        <div>
          <RHFTextArea name="notes" label={t("orderingNotes")} />
        </div>
        <div className="my-4">
          <p className="font-medium text-fluid-xl">{t("resume")}</p>
          <ProductResumeCard paymentData={paymentData} />
        </div>
        <div>
          <p className="text-fluid-lg">{t("description")}</p>
          <div className="flex items-center gap-2 my-4">
            <Checkbox
              id="terms"
              checked={check}
              onCheckedChange={(checked) => setCheck(checked)}
            />
            <label
              htmlFor="terms"
              className="text-fluid-lg leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {t("readConditions")}
            </label>
          </div>
        </div>
        <LoadingButton
          loading={isLoading}
          className="w-full text-white"
          disabled={!check}
        >
          <Icon name="ShoppingCart" size={22} color="white" />
          <p className="ml-2 text-white">{t("finalizePurchase")}</p>
        </LoadingButton>
      </form>
    </Form>
  );
}

export default CheckoutProductForm;
