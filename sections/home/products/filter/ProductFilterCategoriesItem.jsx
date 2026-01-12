"use client";
import PropTypes from "prop-types";

import { pageCountProducts } from "@/config";
import { getFiltredProducts } from "@/redux/slices/product";
import { useDispatch } from "@/redux/store";
import { useFormContext } from "react-hook-form";

ProductFilterCategoriesItem.propTypes = {
  item: PropTypes.object,
  isSelected: PropTypes.bool,
  setPage: PropTypes.func,
  setProducts: PropTypes.func,
  setFilters: PropTypes.func,
  category: PropTypes.object,
};

function ProductFilterCategoriesItem({
  item,
  isSelected,
  setPage,
  setProducts,
  setFilters,
  category,
}) {
  const dispatch = useDispatch();
  const { setValue, getValues } = useFormContext();
  const values = getValues();
  const handleSubCategorieClick = (value) => {
    const { id, name } = value;
    setValue("sousCategories", id);
    setValue("categories", category.id);
    const filterSubCategory = {
      id: "SUB_CATEGORY",
      label: "subCategories",
      value: name,
    };
    const filterCategory = {
      id: "CATEGORY",
      label: "categories",
      value: category.name,
    };

    setFilters((prev) => {
      const newFilters = prev.filter(
        (filterItem) =>
          filterItem.label !== "subCategories" &&
          filterItem.label !== "categories"
      );
      return [...newFilters, filterCategory, filterSubCategory];
    });
    const params = {
      categories: [category.id],
      sub_categories: [id],
      brands: values.brand ? [values.brand] : [],
      offer: values.offer ? [values.offer] : [],
      prices: [...values.price],
      limit: pageCountProducts,
      offset: 0,
    };
    dispatch(getFiltredProducts(setProducts, params));
    setPage(1);
  };
  return (
    <li
      className={`p-1 ml-1 hover:bg-primary/10 rounded cursor-pointer ${
        isSelected ? "text-primary" : "text-primary-text"
      }`}
      onClick={() => handleSubCategorieClick(item)}
    >
      {item.name}
    </li>
  );
}

export default ProductFilterCategoriesItem;
