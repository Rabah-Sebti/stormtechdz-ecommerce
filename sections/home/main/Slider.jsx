"use client";
import React, { useState } from "react";
import PropTypes from "prop-types";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

Slider.propTypes = {
  data: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number,
      media_url: PropTypes.string,
      title: PropTypes.string,
      description: PropTypes.string,
    })
  ),
};

function Slider({ data = [] }) {
  const [api, setApi] = useState(null);
  const [current, setCurrent] = React.useState(0);
  const [count, setCount] = React.useState(0);
  const plugin = React.useRef(Autoplay({ delay: 6000 }));

  React.useEffect(() => {
    if (!api) {
      return;
    }

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);
  return (
    <Carousel
      setApi={setApi}
      plugins={[plugin.current]}
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.play}
      opts={{
        align: "start",
        loop: true,
      }}
      className="rounded-xl relative"
    >
      <CarouselContent className="rounded-xl">
        {data.map((item, index) => {
          if (item.clickable) {
            return (
              <CarouselItem key={index}>
                <Link href={item.route} target="_blank">
                  <div className="img-gradient-back relative h-[300px] md:h-[520px] w-full rounded-xl">
                    <Image
                      src={item.image || ""}
                      fill
                      className="rounded-xl"
                      sizes="100vw"
                      alt="slide_img"
                    />
                  </div>
                </Link>
              </CarouselItem>
            );
          }
          return (
            <CarouselItem key={index}>
              <div className="relative ">
                <div className="img-gradient-back h-[300px] md:h-[520px] w-full rounded-xl">
                  <Image
                    src={item.image || ""}
                    fill
                    className="rounded-xl"
                    sizes="100vw"
                    alt="slide_img"
                  />
                </div>
              </div>
            </CarouselItem>
          );
        })}
      </CarouselContent>
      <div className="w-full absolute bottom-0 z-20 flex items-center justify-end md:justify-between gap-1 p-3">
        <div className="hidden md:flex items-center justify-between gap-1">
          {Array.from({ length: count }).map((_, index) => (
            <Button
              type="button"
              key={index}
              className={`w-6 h-6 rounded-ml p-0 hover:bg-slate-100 cursor-default text-start ${
                current === index + 1
                  ? "bg-primary hover:bg-primary"
                  : " bg-slate-100"
              } `}
            />
          ))}
        </div>
        <div className="flex gap-1">
          <CarouselPrevious
            className="-translate-y-0 rounded-lg mr-2"
            style={{ position: "unset" }}
          />
          <CarouselNext
            className="-translate-y-0 rounded-lg"
            style={{ position: "unset" }}
          />
        </div>
      </div>
    </Carousel>
  );
}

export default Slider;
