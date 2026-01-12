"use client";
import PropTypes from "prop-types";

import { MultiSelect } from "@/components/ui/multi-select";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select-native";
import { createProductOptions } from "@/redux/slices/product";
import { useDispatch } from "@/redux/store";
import { MoveRight } from "lucide-react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";

ProductDetailsOption.propTypes = {
  option: PropTypes.object,
  selectedOptions: PropTypes.object,
  setSelectedOptions: PropTypes.func,
};

function ProductDetailsOption({ option, selectedOptions, setSelectedOptions }) {
  const [selectedFrameworks, setSelectedFrameworks] = useState([]);
  const dispatch = useDispatch();
  const t = useTranslations("products");
  const handleOptionClick = (category, optionItem) => {
    let newSelections;
    setSelectedOptions((prevSelectedItems) => {
      const currentSelections = prevSelectedItems[category];
      const categoryData = option;

      const { min_choice, max_choice } = categoryData;

      if (
        currentSelections.some(
          (selected) => selected.option_id === optionItem.id
        )
      ) {
        newSelections = currentSelections.filter(
          (selected) => selected.option_id !== optionItem.id
        );
      } else {
        if (currentSelections.length < max_choice) {
          newSelections = [
            ...currentSelections,
            {
              option_id: optionItem.id,
              price: optionItem.price,
              name: optionItem.name,
            },
          ];
        } else {
          newSelections = currentSelections;
        }
      }
      const newSelectedOptions = {
        ...prevSelectedItems,
        [category]: newSelections,
      };
      dispatch(createProductOptions(newSelectedOptions));
      return newSelectedOptions;
    });
  };
  const handleClear = (name) => {
    setSelectedOptions((prev) => {
      dispatch(
        createProductOptions({
          ...prev,
          [name]: [],
        })
      );
      return {
        ...prev,
        [name]: [],
      };
    });
  };
  const transformedArray = option.options.map((item) => ({
    label: item.name,
    value: { id: item.id, price: item.price, name: item.name },
    image: item.image,
  }));
  const isEqualMinMaxChoices = option.min_choice === option.max_choice;

  if (option.display_mode === "horizontally") {
    return (
      <div className="mt-2 select-none">
        <p className="text-fluid-sm font-semibold">
          {option.name}{" "}
          <span className="font-normal">
            {`(${
              isEqualMinMaxChoices
                ? `You need to select ${option.min_choice} option(s)`
                : `You need to select between ${option.min_choice} and ${option.max_choice} option`
            } )`}
          </span>
        </p>
        <div className="my-2">
          <div className="flex items-baseline border-slate-200">
            {option.display_items === "image" && (
              <div className="flex flex-row gap-1 text-sm font-bold">
                {option.options.map((item, index) => (
                  <div key={index} className="relative w-7 h-7">
                    <Image
                      src={item.image}
                      className={`object-cover rounded-full ${
                        selectedOptions[option.name]?.some(
                          (selected) => selected.option_id === item.id
                        )
                          ? "border-2 border-[#1F2535]"
                          : ""
                      }`}
                      alt="color"
                      onClick={() => handleOptionClick(option.name, item)}
                      fill
                    />
                  </div>
                ))}
              </div>
            )}
            {option.display_items === "text" && (
              <div className="flex flex-row gap-1 text-sm font-bold">
                {option.options.map((item, index) => (
                  <div
                    className="cursor-pointer"
                    key={index}
                    onClick={() => handleOptionClick(option.name, item)}
                  >
                    <div
                      className={`w-20 h-10 rounded-lg border border-[#1F2535] flex items-center justify-center ${
                        selectedOptions[option.name]?.some(
                          (selected) => selected.option_id === item.id
                        )
                          ? "bg-[#1F2535] text-white"
                          : "text-[#1F2535]"
                      }`}
                    >
                      {item.name}
                    </div>
                  </div>
                ))}
              </div>
            )}
            {option.display_items === "both" && (
              <div className="flex flex-row gap-1 text-sm font-bold">
                {option.options.map((item, index) => (
                  <div
                    key={index}
                    className={`flex items-center space-x-1 cursor-pointer rounded-lg px-2 py-1 bg-slate-100 ${
                      selectedOptions[option.name]?.some(
                        (selected) => selected.option_id === item.id
                      )
                        ? "border border-[#1F2535]"
                        : ""
                    }`}
                    onClick={() => handleOptionClick(option.name, item)}
                  >
                    <div className="relative w-7 h-7">
                      <Image
                        src={item.image || "/default_image.png"}
                        className={` object-cover rounded-full `}
                        alt="option"
                        fill
                      />
                    </div>
                    <span className="select-none">{item?.name}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="my-2 select-none">
      <>
        <p className="text-fluid-sm font-semibold">
          {option.name}
          <span className="font-normal">
            {`(${
              isEqualMinMaxChoices
                ? t("messageSelectIsEqual", { minChoice: option.min_choice })
                : t("messageSelectIsNotEqual", {
                    minChoice: option.min_choice,
                    maxChoice: option.max_choice,
                  })
            } )`}
          </span>
        </p>
        <div className="my-2">
          <MultiSelect
            options={transformedArray}
            onValueChange={handleOptionClick}
            defaultValue={selectedOptions[option.name]}
            placeholder={`${t("select")} ${option.name}`}
            variant="inverted"
            animation={2}
            maxCount={2}
            name={option.name}
            displayType={option.display_items}
            maxSelected={option.max_choice}
            onClear={handleClear}
          />
        </div>
      </>
    </div>
  );
}

export default ProductDetailsOption;
