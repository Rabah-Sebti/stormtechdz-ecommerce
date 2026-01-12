"use client";
import React from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { useRouter } from "next/navigation";

function NavVerticalFiltersItem({ hasChild, item }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useRouter();
  const renderContent = (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full py-0">
      <div className="flex items-center justify-between space-x-4 pr-8">
        <Link
          href={`/products?category=${item.id}`}
          className="text-sm text-white"
        >
          {item.name}
        </Link>
        <CollapsibleTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className="w-9 p-0 text-white hover:text-white hover:bg-inherit"
          >
            {/* <ChevronsUpDown className="h-4 w-4 " /> */}
            {isOpen ? (
              <ChevronUp className="h-4 w-4 " />
            ) : (
              <ChevronDown className="h-4 w-4 " />
            )}
            <span className="sr-only">Toggle</span>
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="flex flex-col gap-2 pl-1">
        {item.sub_categories.map((subCategorie, index) => (
          <Link
            key={index}
            href={`/products?category=${item.id}&subCategory=${subCategorie.id}`}
            className="text-white text-sm"
            style={{
              animation: `fadeIn 0.5s linear ${0.03 * (index + 1)}s both`,
            }}
          >
            {subCategorie.name}
          </Link>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
  if (!hasChild) {
    return (
      <div className="py-0">
        <Link
          href={`/products?category=${item.id}`}
          className="text-white text-sm pr-8"
        >
          {item.name}
        </Link>
      </div>
    );
  }
  return <>{renderContent}</>;
}

export default NavVerticalFiltersItem;
