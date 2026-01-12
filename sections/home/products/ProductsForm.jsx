"use client";
import PropTypes from "prop-types";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import ProductsList from "@/sections/home/products/ProductsList";
import { useDispatch, useSelector } from "@/redux/store";
import ProductSort from "@/sections/home/products/ProductSort";
import ProductFilterToobar from "@/sections/home/products/filter/ProductFilterToolbar";
import {
  getFiltredProducts,
  getProducts,
  getProductsFilters,
} from "@/redux/slices/product";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { pageCountProducts } from "@/config";
import DataNotFound from "@/components/not-found/DataNotFound";
import ProductFilterDrawer from "./filter/ProductFilterDrawer";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { isEmpty } from "lodash";

ProductsForm.propTypes = {
  queryParams: PropTypes.object,
};

function ProductsForm({ queryParams }) {
  const [page, setPage] = useState(0);
  const [products, setProducts] = useState([]);
  const [openFilterDrawer, setOpenFilterDrawer] = useState(false);
  const [filters, setFilters] = useState([]);
  const isSmallScreen = useMediaQuery("(max-width: 768px)");
  const navigate = useRouter();
  const dispatch = useDispatch();
  const t = useTranslations("products");
  const { productsTotalData, isLoading, prices } = useSelector(
    (state) => state.product
  );

  // const hasNextPageE=page < Math.ceil(productsTotalData / pageCountProducts)
  const hasNextPage = page * pageCountProducts < productsTotalData;
  // filter drawer
  const handleOpenFilterDrawer = () => {
    setOpenFilterDrawer(true);
  };
  const handleCloseFilterDrawer = () => {
    setOpenFilterDrawer(false);
  };
  // form
  const form = useForm({
    defaultValues: {
      categories: "",
      sousCategories: "",
      brand: "",
      offer: "",
      price: [0, 0],
      sortBy: "default",
    },
    values: {
      price: [prices?.min_price, prices?.max_price],
    },
  });

  const {
    reset,
    watch,
    formState: { dirtyFields },
  } = form;

  const values = watch();

  // reset filter
  const handleResetFilter = () => {
    reset();
    setFilters([]);
    const params = {
      limit: pageCountProducts,
      offset: 0,
    };
    if (!isEmpty(queryParams)) {
      navigate.replace("/products");
    }
    dispatch(getFiltredProducts(setProducts, params));
    setPage(1);
  };
  const isDefault =
    (!values.categories &&
      !dirtyFields.price &&
      !values.sousCategories &&
      !values.brand &&
      !values.offer) ||
    false;
  // get filtred data
  const onSubmit = async (data) => {
    try {
      const params = {
        categories: [values.categories],
        sub_categories: [values.sousCategories],
        prices: values.price,
        limit: pageCountProducts,
        offset: 0,
      };
      dispatch(getFiltredProducts(setProducts, params));
      setPage(1);
    } catch (error) {}
  };
  // get sub brands
  useEffect(() => {
    dispatch(getProductsFilters());
  }, [dispatch]);
  // get data for the first time
  useEffect(() => {
    const params = {
      limit: pageCountProducts,
      offset: 0,
      brands: queryParams?.brand ? [queryParams?.brand] : [],
      categories: queryParams?.category ? [queryParams?.category] : [],
      subCategory: queryParams?.subCategory ? [queryParams?.subCategory] : [],
    };
    dispatch(getFiltredProducts(setProducts, params));
    setPage(1);
  }, [dispatch, queryParams]);
  // fetch data on scroll
  const fetchData = () => {
    const params = {
      categories: values.categories ? [values.categories] : [],
      sub_categories: values.sousCategories ? [values.sousCategories] : [],
      prices: [...values.price],
      sortBy: values.sortBy,
      limit: pageCountProducts,
      offset: page * pageCountProducts,
    };
    dispatch(getProducts(setProducts, params));
    setPage((prev) => prev + 1);
  };

  const isNotFound = products.length === 0 && !isLoading;
  return (
    <div className="">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 py-4">
          <div className="w-full flex gap-4">
            {!isSmallScreen && (
              <div className="hidden md:flex basis-1/4">
                <ProductFilterToobar
                  isDefault={isDefault}
                  reset={handleResetFilter}
                  setProducts={setProducts}
                  setPage={setPage}
                  pageCount={pageCountProducts}
                  filters={filters}
                  setFilters={setFilters}
                />
              </div>
            )}
            {isSmallScreen && openFilterDrawer && (
              <ProductFilterDrawer
                open={openFilterDrawer}
                onClose={handleCloseFilterDrawer}
                setProducts={setProducts}
                setPage={setPage}
                filters={filters}
                setFilters={setFilters}
                isDefault={isDefault}
                reset={handleResetFilter}
              />
            )}
            <div className="w-full md:basis-3/4 h-min z-30">
              <div className="mx-2 relative">
                <div className=" flex justify-between items-center w-full h-10">
                  <p className="text-fluid-lg text-primary-text font-medium">
                    {t("allProducts")}({products.length})
                  </p>
                  <div className="flex flex-row justify-end items-center flex-wrap  gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      className="flex md:hidden flex-row items-center gap-1 bg-white shadow-10 h-10"
                      onClick={handleOpenFilterDrawer}
                    >
                      <p>Filtre</p>
                    </Button>
                    <div className="flex flex-row gap-1 items-center">
                      <p className="text-fluid-sm hidden md:flex">
                        {t("sortBy")}
                      </p>
                      <ProductSort
                        setProducts={setProducts}
                        setPage={setPage}
                        pageCount={pageCountProducts}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <ProductsList
                products={products}
                fetchData={fetchData}
                hasNextPage={hasNextPage}
              />
              {isNotFound && !isLoading && <DataNotFound />}
            </div>
          </div>
        </form>
      </Form>
    </div>
  );
}

export default ProductsForm;
