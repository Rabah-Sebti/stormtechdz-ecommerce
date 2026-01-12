import PropTypes from "prop-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductRow from "./ProductRow";
import { getProductsByTypeData } from "@/utils/api";

const chunkArray = (array, size) => {
  const chunkedArray = [];
  for (let i = 0; i < array.length; i += size) {
    chunkedArray.push(array.slice(i, i + size));
  }
  return chunkedArray;
};

BestSellerProducts.propTypes = {
  data: PropTypes.array,
  locale: PropTypes.string,
};

export default async function BestSellerProducts({ title, locale }) {
  const topSaleProducts = await getProductsByTypeData("top_sale", locale);
  const groupedData = chunkArray(topSaleProducts.data, 4);

  return (
    <div className="my-6">
      <Carousel opts={{ align: "start" }}>
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-fluid-xl font-bold">{title}</p>
          </div>
          <div>
            <CarouselPrevious
              className="-translate-y-0 mr-2 bg-primary text-white rounded-lg"
              style={{ position: "unset" }}
            />
            <CarouselNext
              className="-translate-y-0 mr-2 bg-primary text-white rounded-lg"
              style={{ position: "unset" }}
            />
          </div>
        </div>
        <CarouselContent>
          {groupedData.map((group, groupIndex) => (
            <CarouselItem key={groupIndex}>
              <div className="grid grid-cols-1 md:grid-cols-2">
                {group.map((item, itemIndex) => (
                  <div key={itemIndex} className="p-1">
                    <ProductRow product={item} />
                  </div>
                ))}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}
