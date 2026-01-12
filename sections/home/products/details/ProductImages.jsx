"use client";
import PropTypes from "prop-types";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import { useState } from "react";

ProductImages.propTypes = {
  data: PropTypes.object,
};
function ProductImages({ data }) {
  const [selectedImage, setSelectedImage] = useState(data?.images[0] || "");

  return (
    <div className="flex flex-col gap-2">
      <div className="relative  h-[250px]">
        <Image
          src={selectedImage || "/default_image.png"}
          className="rounded-md border object-contain "
          alt="product"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
      <div>
        {data?.images.length > 0 && (
          <Carousel
            opts={{
              align: "start",
            }}
            className="border px-12 py-2 rounded-md"
          >
            <CarouselContent className="">
              {data.images.map((item, index) => (
                <CarouselItem key={index} className="basis-1/2 ">
                  <div className="relative h-[130px]">
                    <Image
                      key={index}
                      className={`border-2 rounded-md object-contain ${
                        selectedImage === item ? "border-primary" : ""
                      } `}
                      src={item}
                      onClick={() => setSelectedImage(item)}
                      alt="product"
                      sizes="(min-width: 808px) 50vw, 100vw"
                      fill
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-1 bg-primary text-white rounded-lg" />
            <CarouselNext className="right-1 bg-primary text-white rounded-lg" />
          </Carousel>
        )}
      </div>
    </div>
  );
}

export default ProductImages;
