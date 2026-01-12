"use client";
import PropTypes from "prop-types";

import { useRouter } from "next/navigation";
import { CommandItem } from "@/components/ui/command";

SubCategoryItem.propTypes = {
  categoryId: PropTypes.number,
  subCategory: PropTypes.object,
};
function SubCategoryItem({ categoryId, subCategory }) {
  const navigate = useRouter();
  return (
    <CommandItem
      key={subCategory.id}
      className="cursor-pointer"
      value={subCategory.id}
      onSelect={(value) => {
        navigate.push(
          `/products?category=${categoryId}&subCategory=${subCategory.id}`
        );
      }}
    >
      {subCategory.name}
    </CommandItem>
  );
}

export default SubCategoryItem;
