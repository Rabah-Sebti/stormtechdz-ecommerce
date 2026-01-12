"use client";
import PropTypes from "prop-types";
import * as React from "react";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import { useDispatch, useSelector } from "@/redux/store";
import { getFiltredProducts, getProducts } from "@/redux/slices/product";
import { useLocale, useTranslations } from "next-intl";
import { getLangDir } from "rtl-detect";
import dynamic from "next/dynamic";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageCountProductsSearch } from "@/config";
const SearchDialogContent = dynamic(() => import("./SearchDialogContent"));

SearchDialog.propTypes = {
  isMobile: PropTypes.bool,
};
export default function SearchDialog({ isMobile = false }) {
  const { isLoading } = useSelector((state) => state.product);
  const [open, setOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState("");
  const [products, setProducts] = React.useState([]);
  const t = useTranslations("Index");
  const locale = useLocale();
  const dir = getLangDir(locale);
  const dispatch = useDispatch();
  const handleClose = () => {
    setOpen(!open);
    setSearchText("");
  };
  const handleTextChange = (newVal) => {
    setSearchText(newVal);
    debouncedRequest();
    return newVal;
  };

  const debouncedRequest = useDebounce(() => {
    const params = {
      limit: pageCountProductsSearch,
      offset: 0,
      search: searchText,
    };
    dispatch(getFiltredProducts(setProducts, params));
  });

  React.useEffect(() => {
    const down = (e) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return (
    <>
      {!isMobile && (
        <div className="relative hidden md:flex">
          <Input
            className="custom-input pr-10 !rounded-b-none text-[#FFF] font-light border-0 "
            style={{ backgroundColor: "#404552" }}
            placeholder={t("searchPlaceholder")}
            onClick={() => setOpen(!open)}
            readOnly
          />
          {dir === "ltr" && (
            <p className="absolute right-2 top-2 text-sm text-muted-foreground">
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">Ctrl</span>K
              </kbd>
            </p>
          )}
          {dir === "rtl" && (
            <p className="absolute left-2 top-2 text-sm text-muted-foreground">
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100">
                <span className="text-xs">Ctrl</span>K
              </kbd>
            </p>
          )}
        </div>
      )}
      <div className="flex justify-end md:hidden">
        <Button
          variant="secondary"
          size="icon"
          className="h-9 w-9 rounded-full relative bg-primary text-[#FFFFFF] hover:bg-white hover:text-primary"
          onClick={() => setOpen(!open)}
        >
          <Search className="h-6 w-6" />
        </Button>
      </div>
      {open && (
        <SearchDialogContent
          open={open}
          handleClose={handleClose}
          handleTextChange={handleTextChange}
          searchText={searchText}
          isLoading={isLoading}
          products={products}
        />
      )}
    </>
  );
}
