import PropTypes from "prop-types";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Icon from "@/components/ui/icon";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Command, CommandGroup, CommandList } from "@/components/ui/command";
import Image from "next/image";
import { getLangDir } from "rtl-detect";
import SubCategoryItem from "./SubCategoryItem";
import CategoryItem from "./CategoryItem";
import { getCategoriesData } from "@/utils/api";
import Link from "next/link";

DropdownCategories.propTypes = {
  title: PropTypes.string,
  locale: PropTypes.string,
};

async function DropdownCategories({ title, locale }) {
  const categories = await getCategoriesData(locale);
  const dir = getLangDir(locale);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="w-[200px] md:w-[280px] bg-primary px-3 py-2 border border-primary rounded-none rounded-t-md text-[#FFF]">
          <div className="w-full">
            <div className="flex justify-between items-center">
              <div className="flex flex-row space-x-1 items-center">
                <span className="mr-2">
                  <Icon name="LayoutList" size={14} />
                </span>
                <span>{title}</span>
              </div>
              <ChevronDown />
            </div>
          </div>
        </Button>
      </DropdownMenuTrigger>
      <div>
        <DropdownMenuContent
          className="w-[200px] md:w-[280px] px-3 py-2 border border-primary rounded-none rounded-b-md "
          dir={dir}
        >
          {categories.data.map((categorie, index) => {
            if (categorie.sub_categories.length > 0) {
              return (
                <DropdownMenuSub key={index}>
                  <DropdownMenuSubTrigger
                    className=""
                    dir={dir}
                    // onClick=
                  >
                    <Link
                      className="flex"
                      href={`/products?category=${categorie.id}`}
                    >
                      <Image
                        src={categorie.image}
                        alt="cat"
                        width={16}
                        height={16}
                        className={dir === "ltr" ? "mr-2" : "ml-2"}
                      />
                      {categorie.name}
                    </Link>
                  </DropdownMenuSubTrigger>
                  <DropdownMenuSubContent dir="rtl" className="p-0">
                    <Command>
                      <CommandList>
                        <CommandGroup>
                          {categorie.sub_categories.map(
                            (subCategorie, subIndex) => (
                              <SubCategoryItem
                                key={subIndex}
                                categoryId={categorie.id}
                                subCategory={subCategorie}
                              />
                            )
                          )}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </DropdownMenuSubContent>
                </DropdownMenuSub>
              );
            } else {
              return (
                <CategoryItem key={index} category={categorie} dir={dir} />
              );
            }
          })}
        </DropdownMenuContent>
      </div>
    </DropdownMenu>
  );
}
export default DropdownCategories;
