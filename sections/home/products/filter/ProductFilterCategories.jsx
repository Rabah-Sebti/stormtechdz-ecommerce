"use client";
import PropTypes from "prop-types";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card";
import { useDispatch, useSelector } from "../../../../redux/store";
import ProductFilterCategoriesItem from "./ProductFilterCategoriesItem";
import { useFormContext } from "react-hook-form";
import { getFiltredProducts } from "@/redux/slices/product";
import { toInteger } from "lodash";
import { ChevronDown, ChevronUp, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { pageCountProducts } from "@/config";

ProductFilterCategories.propTypes = {
  setProducts: PropTypes.func,
  setPage: PropTypes.func,
  title: PropTypes.string,
  setFilters: PropTypes.func,
};

function ProductFilterCategories({ setPage, setProducts, title, setFilters }) {
  const [openSubCategories, setOpenSubCategories] = useState([]);
  const [openCategories, setOpenCategories] = useState(false);
  const dispatch = useDispatch();
  const { watch, setValue } = useFormContext();
  const values = watch();

  const { categories } = useSelector((state) => state.product);

  const handleCategorieClick = (value) => {
    const { id, name } = value;
    setValue("sousCategories", "");
    setValue("categories", id);
    const filter = {
      id: "CATEGORY",
      label: "categories",
      value: name,
    };

    setFilters((prev) => {
      const newFilters = prev.filter(
        (filterItem) =>
          filterItem.label !== "categories" &&
          filterItem.label !== "subCategories"
      );
      return [...newFilters, filter];
    });
    const params = {
      categories: [id],
      brands: values.brand ? [values.brand] : [],
      offer: values.offer ? [values.offer] : [],
      prices: [...values.price],
      limit: pageCountProducts,
      offset: 0,
    };
    dispatch(getFiltredProducts(setProducts, params));
    setPage(1);
  };
  const handleOpenSubCategories = (e, subId) => {
    e.stopPropagation();
    setOpenSubCategories((prev) =>
      prev.includes(subId)
        ? prev.filter((value) => value !== subId)
        : [...prev, subId]
    );
  };

  return (
    <Card className="p-0 rounded-xl border-none">
      <CardHeader className="p-4 rounded-t-lg ">
        <CardTitle className="flex justify-between items-center font-semibold text-fluid-lg ">
          <p>{title}</p>
          {openCategories ? (
            <Minus
              onClick={() => setOpenCategories(false)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          ) : (
            <Plus
              onClick={() => setOpenCategories(true)}
              className="cursor-pointer hover:bg-slate-100 p-1"
            />
          )}
        </CardTitle>
      </CardHeader>
      {openCategories && (
        <CardContent>
          <ul className="my-2">
            {categories.map((categ, index) => (
              <li
                key={index}
                style={{
                  animation: `fadeIn 0.5s linear ${0.05 * (index + 1)}s both`,
                }}
              >
                <div>
                  <p
                    className={`flex text-fluid-sm p-1 hover:bg-primary/10 rounded  ${
                      toInteger(values.categories) === categ.id
                        ? "text-primary"
                        : "text-primary-text"
                    }`}
                    onClick={() => handleCategorieClick(categ)}
                  >
                    <span className="mr-1 cursor-pointer max-w-[80%]">
                      {categ.name}
                    </span>
                    {categ.sub_categories.length > 0 && (
                      <>
                        {openSubCategories.includes(categ.id) ? (
                          <ChevronUp
                            className="ml-auto cursor-pointer"
                            onClick={(e) =>
                              handleOpenSubCategories(e, categ.id)
                            }
                          />
                        ) : (
                          <ChevronDown
                            className="ml-auto cursor-pointer"
                            onClick={(e) =>
                              handleOpenSubCategories(e, categ.id)
                            }
                          />
                        )}
                      </>
                    )}
                  </p>
                  <ul className="ml-2 mt-2 text-fluid-sm space-y-1">
                    {openSubCategories.includes(categ.id) &&
                      categ.sub_categories.map((suCateg, index2) => (
                        <ProductFilterCategoriesItem
                          key={index2}
                          item={suCateg}
                          isSelected={
                            toInteger(values.sousCategories) === suCateg.id
                          }
                          setPage={setPage}
                          setProducts={setProducts}
                          setFilters={setFilters}
                          category={categ}
                        />
                      ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      )}
    </Card>
  );
}

export default ProductFilterCategories;
