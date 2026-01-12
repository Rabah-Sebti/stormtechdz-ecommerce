"use client";
import PropTypes from "prop-types";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { FormControl, FormField, FormItem } from "@/components/ui/form";
import { useFormContext } from "react-hook-form";
import Icon from "@/components/ui/icon";
import { Button } from "@/components/ui/button";
import { useDispatch } from "@/redux/store";
import { getFiltredProducts } from "@/redux/slices/product";
import { useTranslations } from "next-intl";

const OPTIONS_SORT = [
  { value: "default", label: "default" },
  { value: "newest", label: "mostRecent" },
  { value: "best_seller", label: "bestSeller" },
];

function renderLabel(label) {
  return {
    default: "default",
    newest: "mostRecent",
    best_seller: "bestSeller",
  }[label];
}

ProductSort.prototypes = {
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  pageCount: PropTypes.number,
};

function ProductSort({ setProducts, setPage, pageCount }) {
  const dispatch = useDispatch();
  const t = useTranslations("products");
  const { control, getValues } = useFormContext();
  const values = getValues();
  const handleSortByChange = (value) => {
    const params = {
      categories: values.categories ? [values.categories] : [],
      sub_categories: values.sousCategories ? [values.sousCategories] : [],
      prices: [...values.price],
      brands: values.brand ? [values.brand] : [],
      offer: values.brand ? [values.brand] : [],
      sortBy: value === "default" ? "" : value,
      limit: pageCount,
      offset: 0,
    };
    dispatch(getFiltredProducts(setProducts, params)).then((status) => {
      if (status === 200) {
        setPage(1);
      }
    });
    return value;
  };
  return (
    <FormField
      name="sortBy"
      control={control}
      render={({ field, fieldState: { error } }) => (
        <FormItem className="w-[170px]">
          <FormControl>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-[170px] bg-white shadow-10 flex items-center h-10"
                >
                  <div className="flex flex-row space-x-2 items-center">
                    <div>
                      <Icon name="ListFilter" size={14} />
                    </div>
                    <div className="flex flex-row items-center space-x-1">
                      <p className="text-sm font-semibold">
                        {t(renderLabel(field.value))}
                      </p>
                      <Icon name="ChevronDown" size={16} />
                    </div>
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {OPTIONS_SORT.map((item, index) => (
                  <DropdownMenuItem
                    key={index}
                    className={`${
                      field.value === item.value ? "bg-gray-200" : ""
                    } hover:bg-gray-300 cursor-pointer`}
                    onClick={() => {
                      field.onChange(handleSortByChange(item.value));
                    }}
                  >
                    {t(item.label)}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </FormControl>
        </FormItem>
      )}
    />
  );
}

export default ProductSort;
