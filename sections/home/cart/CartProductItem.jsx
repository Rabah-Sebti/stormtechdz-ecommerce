"use client";
import PropTypes from "prop-types";
import { MinusCircle, PlusCircle, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

CartProductItem.propTypes = {
  item: PropTypes.object,
  onDelete: PropTypes.func,
  onIncrease: PropTypes.func,
  onDecrease: PropTypes.func,
};

function CartProductItem({ item, onDelete, onIncrease, onDecrease }) {
  const t = useTranslations("Cart");
  return (
    <>
      <div className="hidden md:flex items-center justify-between flex-wrap gap-2">
        <div className="flex flex-row items-center space-x-4">
          <div className="relative h-[120px] w-[120px]">
            <Image
              src={
                item.media_urls.images.length > 0
                  ? item.media_urls.images[0]
                  : "/default_image.png"
              }
              className="rounded object-cover"
              fill
              alt="product"
            />
          </div>
          <div className="max-w-[400px]">
            <p className="font-medium text-fluid-lg line-clamp-1">
              {item.name}
            </p>
            {item.options.length > 0 && (
              <p className="text-fluid-sm flex flex-row gap-1 text-slate-500 line-clamp-1">
                {t("options")}:
                {item.options.map((option, index) => (
                  <span key={index}>{option.name}</span>
                ))}
              </p>
            )}
            <div className="mt-1 flex items-center justify-center p-1  h-[36px] w-[120px] bg-[#F0F6FE] rounded-lg">
              <Button
                className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
                onClick={onDecrease}
                disabled={item.quantity <= 1}
              >
                <MinusCircle size={18} className="text-black" />
              </Button>
              <p className="mx-2">{item.quantity}</p>
              <Button
                className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
                onClick={onIncrease}
              >
                <PlusCircle size={18} className="text-black" />
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex flex-col items-center gap-2 min-w-[100px]">
            <p className="font-bold">{item.price}DZD</p>
            <Button
              className="bg-[#FEF0F0] text-[#FF4A4A] hover:bg-[#FEF0F0] flex items-center justify-evenly"
              onClick={onDelete}
            >
              <Trash2 size={18} />
              {t("delete")}
            </Button>
          </div>
        </div>
      </div>
      <Card className="block md:hidden relative rounded-xl  border-none shadow-none p-0">
        <CardHeader className="p-0 relative mx-auto h-[120px] max-w-[200px]">
          <Image
            src={
              item.media_urls.images.length > 0
                ? item.media_urls.images[0]
                : "/default_image.png"
            }
            className="rounded-xl object-cover cursor-pointer"
            alt="Product Image"
            sizes="(max-width: 768px) 100vw, 33vw"
            fill
          />
        </CardHeader>
        <CardContent className=" p-4 ">
          <div className="mb-2">
            <div className="flex justify-between ">
              <p
                title={item?.name}
                className="text-fluid-lg font-bold max-w-[65%] "
              >
                {item?.name}
              </p>
              <p className="text-fluid-lg font-bold text-primary">
                {item.price}DZD
              </p>
            </div>
            {item.options.length > 0 && (
              <p className="text-fluid-sm flex flex-row gap-1 text-slate-500 line-clamp-1">
                {t("options")}:
                {item.options.map((option, index) => (
                  <span key={index}>{option.name}</span>
                ))}
              </p>
            )}
          </div>
          <div className="flex justify-between">
            <div className="mt-1 flex items-center justify-center p-1  h-[36px] w-[120px] bg-[#F0F6FE] rounded-lg">
              <Button
                className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
                onClick={onDecrease}
                disabled={item.quantity <= 1}
              >
                <MinusCircle size={18} className="text-black" />
              </Button>
              <p className="mx-2">{item.quantity}</p>
              <Button
                className="w-[30px] h-[30px] rounded-full p-0 bg-inherit hover:bg-slate-300"
                onClick={onIncrease}
              >
                <PlusCircle size={18} className="text-black" />
              </Button>
            </div>
            <Button
              className="bg-[#FEF0F0] text-[#FF4A4A] hover:bg-[#FEF0F0] flex items-center justify-evenly"
              onClick={onDelete}
            >
              <Trash2 size={18} />
              {t("delete")}
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}

export default CartProductItem;
