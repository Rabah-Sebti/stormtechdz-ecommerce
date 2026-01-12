"use client";
import PropTypes from "prop-types";

import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import Icon from "@/components/ui/icon";
import { Separator } from "@/components/ui/separator";
import { ChevronDown } from "lucide-react";

Faqs.propTypes = {
  title: PropTypes.string,
};
function Faqs({ title }) {
  return (
    <div className="mb-4 hidden md:block">
      <div className="flex flex-row gap-2 items-center mb-4 bg-primary p-2 rounded-lg text-[#FFF]">
        <span className="">
          <Icon name="Zap" size={14} />
        </span>
        <span className="text-fluid-xl">{title}</span>
      </div>
      <div className="px-4">
        <Collapsible className="w-full space-y-2">
          <div className="flex items-center justify-between space-x-4">
            <h4 className="text-sm font-semibold">
              How to order from the website?
            </h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-9 p-0">
                <ChevronDown className="h-4 w-4" />
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent className="space-y-2">
            <div className="rounded-md py-3  text-sm">
              <p>
                Lorem ipsum dolor sit amet, consei cteture adu elit, sed do
                eiusmod uo temporut labore et doremon lukum dolore magna aliqua.
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <Separator className="my-2 " />
        <Collapsible className="w-full space-y-2">
          <div className="flex items-center justify-between space-x-4 ">
            <h4 className="text-sm font-semibold">
              How to order from the website?
            </h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-9 p-0">
                <ChevronDown className="h-4 w-4" />
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent className="space-y-2">
            <div className="rounded-md py-3  text-sm">
              <p>
                Lorem ipsum dolor sit amet, consei cteture adu elit, sed do
                eiusmod uo temporut labore et doremon lukum dolore magna aliqua.
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
        <Separator className="my-2 " />

        <Collapsible className="w-full space-y-2">
          <div className="flex items-center justify-between space-x-4">
            <h4 className="text-sm font-semibold">
              How to order from the website?
            </h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm" className="w-9 p-0">
                <ChevronDown className="h-4 w-4" />
                <span className="sr-only">Toggle</span>
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent className="space-y-2">
            <div className="rounded-md py-3  text-sm">
              <p>
                Lorem ipsum dolor sit amet, consei cteture adu elit, sed do
                eiusmod uo temporut labore et doremon lukum dolore magna aliqua.
              </p>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}

export default Faqs;
