"use client";
import PropTypes from "prop-types";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import ProductCard from "../ProductCard";
RelatedProducts.propTypes = {
  productRelatedProduct: PropTypes.array,
};
function RelatedProducts({ productRelatedProduct }) {
  return (
    <div>
      <Carousel
        className="py-2 relative px-10"
        opts={{
          align: "start",
        }}
      >
        <CarouselContent>
          {productRelatedProduct.map((item, index) => (
            <CarouselItem key={index} className={`md:basis-1/2 lg:basis-1/3`}>
              <div className="p-1">
                <ProductCard product={item} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 bg-primary text-white rounded-lg" />
        <CarouselNext className="right-0 bg-primary text-white rounded-lg" />
      </Carousel>
    </div>
  );
}

export default RelatedProducts;
