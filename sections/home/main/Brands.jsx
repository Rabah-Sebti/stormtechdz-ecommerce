import PropTypes from "prop-types";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import BrandItem from "./BrandItem";
import { getBrandsData } from "@/utils/api";

Brands.propTypes = {
  title: PropTypes.string,
  locale: PropTypes.string,
};

async function Brands({ title, locale }) {
  const brands = await getBrandsData(locale);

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
          {brands.data.map((item, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
              <BrandItem brand={item} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
}

export default Brands;
