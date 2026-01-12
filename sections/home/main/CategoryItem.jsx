"use client";
import PropTypes from "prop-types";

import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import Image from "next/image";
import { useRouter } from "next/navigation";

CategoryItem.propTypes = {
  category: PropTypes.object,
  dir: PropTypes.string,
};
function CategoryItem({ category, dir }) {
  const navigate = useRouter();
  return (
    <DropdownMenuItem
      className="cursor-pointer"
      onClick={() => navigate.push(`/products?category=${category.id}`)}
    >
      <Image
        src={category.image || ""}
        alt="cat"
        width={16}
        height={16}
        className={dir === "ltr" ? "mr-2" : "ml-2"}
      />
      {category.name}
    </DropdownMenuItem>
  );
}

export default CategoryItem;
