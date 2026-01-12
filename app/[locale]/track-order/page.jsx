import { sum } from "lodash";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { getOrderData } from "@/utils/api";

export default async function page({ searchParams, params }) {
  const orderData = await getOrderData(searchParams.uuid, params.locale);
  const t = await getTranslations("Track");
  const subtotalProducts = sum(
    orderData?.data?.product_orders.map(
      (product) => product.price * product.quantity
    )
  );
  return (
    <div className="">
      <div className="px-10 md:px-16 xl:px-32 my-8">
        <div>
          <h2 className="font-medium text-fluid-2xl">{t("orderTracking")}</h2>
        </div>
        <div className="mt-8 flex items-center justify-between">
          <div>
            <Image
              src="/logo-black-horizontal.jpg"
              className="object-contain"
              alt="logo"
              width={220}
              height={100}
            />
          </div>
          <div>
            <p className="font-medium">
              {t("order")} {orderData?.data?.uuid}
            </p>
            <p className="font-medium">
              {t("date")}:
              <span className=" font-normal">
                {orderData?.data?.created_at}
              </span>
            </p>
          </div>
        </div>
        <div className="my-2">
          <Separator className="border" />
        </div>
        <div className="flex justify-between items-center">
          <p className="font-medium">
            {t("soldTo")}:{" "}
            <span className="font-normal">{orderData?.data?.client?.name}</span>
          </p>
          <p>
            <span className="font-medium">{t("phone")}:</span>
            {orderData?.data?.client?.phone}
          </p>
        </div>
        <div className="my-4">
          <p className="text-fluid-xl text-primary font-medium">
            {t("summary")}
          </p>
          <div className="border rounded-lg mt-2">
            <Table className="">
              <TableBody>
                {orderData?.data.product_orders.map((product) => (
                  <TableRow key={product?.id} className='hover:bg-inherit"'>
                    <TableCell className="font-medium">
                      <div className="flex flex-row space-x-1 items-center">
                        <Image
                          className="object-cover"
                          src={product?.image || "/default_image.png"}
                          alt="product"
                          width={40}
                          height={40}
                        />
                        <p>{product?.name}</p>
                      </div>
                    </TableCell>
                    <TableCell align="right">X{product?.quantity}</TableCell>
                    <TableCell align="right">{product?.price}DZD</TableCell>
                  </TableRow>
                ))}
                <TableRow className="hover:bg-inherit ">
                  <TableCell>{t("total")}</TableCell>
                  <TableCell align="right"></TableCell>
                  <TableCell align="right">{subtotalProducts}DZD</TableCell>
                </TableRow>
                <TableRow className="hover:bg-inherit">
                  <TableCell>{t("paymentOnDelivery")}</TableCell>
                  <TableCell></TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </div>
        </div>
        <div>
          <p className="text-fluid-xl text-primary font-medium">
            {t("deliveryAddress")}
          </p>
          <div className="flex flex-row gap-2 text-fluid-lg mt-1">
            <p>
              <span className="font-medium">{t("address")}:</span>
              {orderData?.data?.delivery_address?.address}
            </p>
            <p>
              <span className="font-medium">{t("city")}:</span>
              {orderData?.data?.delivery_address?.city}
            </p>
            <p>
              <span className="font-medium">{t("state")}:</span>
              {orderData?.data?.delivery_address?.state}
            </p>
          </div>
          {orderData?.data?.delivery_service?.length > 0 && (
            <p className="text-fluid-lg text-primary">Informations de suivi</p>
          )}
        </div>
      </div>
    </div>
  );
}
