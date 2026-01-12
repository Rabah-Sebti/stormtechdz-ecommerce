import PropTypes from "prop-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductRow from "./ProductRow";
import Icon from "@/components/ui/icon";
import { getLangDir } from "rtl-detect";
import { getProductsByTypeData } from "@/utils/api";

FlashSaleProducts.propTypes = {
  data: PropTypes.array,
  locale: PropTypes.string,
};

const chunkArray = (array, size) => {
  const chunkedArray = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArray.push(array.slice(i, i + size));
  }
  return chunkedArray;
};

async function FlashSaleProducts({ title, locale }) {
  const flashSaleProducts = await getProductsByTypeData("flash_sale", locale);
  const groupedData = chunkArray(flashSaleProducts.data, 6);
  const dir = getLangDir(locale);
  return (
    <div className="">
      <Carousel opts={{ align: "start" }}>
        <div className="flex items-center bg-primary p-2 mb-4 rounded-lg text-[#FFF]">
          <div className="flex flex-row gap-2 items-center">
            <span className="">
              <Icon name="Zap" size={14} />
            </span>
            <span className="text-fluid-xl">{title}</span>
          </div>
          <div className="flex ml-auto">
            <CarouselPrevious
              className="-translate-y-0 rounded-lg mr-1 bg-inherit border-none text-white h-auto w-auto"
              style={{ position: "unset" }}
              icon={dir === "ltr" ? "ChevronLeft" : "ChevronRight"}
            />
            <CarouselNext
              className="-translate-y-0 rounded-lg bg-inherit border-none text-white h-auto w-auto"
              style={{ position: "unset" }}
              icon={dir === "ltr" ? "ChevronRight" : "ChevronLeft"}
            />
          </div>
        </div>
        <CarouselContent>
          {groupedData.map((group, groupIndex) => (
            <CarouselItem key={groupIndex}>
              {group.map((item, itemIndex) => (
                <div key={itemIndex} className="p-1">
                  <ProductRow product={item} shadow={false} smView={true} />
                </div>
              ))}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export default FlashSaleProducts;
