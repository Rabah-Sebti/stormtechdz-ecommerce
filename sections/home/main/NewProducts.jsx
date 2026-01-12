import PropTypes from "prop-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "./ProductCard";
import { getProductsByTypeData } from "@/utils/api";

NewProducts.propTypes = {
  title: PropTypes.string,
  locale: PropTypes.string,
};

async function NewProducts({ title, locale }) {
  const newProducts = await getProductsByTypeData("new", locale);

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
        <CarouselContent className="py-2 px-2">
          {newProducts.data.map((item, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <ProductCard product={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export default NewProducts;
