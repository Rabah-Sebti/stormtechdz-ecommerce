import PropTypes from "prop-types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Search, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

SearchDialogContent.propTypes = {
  open: PropTypes.bool,
  handleClose: PropTypes.func,
  handleTextChange: PropTypes.func,
  searchText: PropTypes.string,
  isLoading: PropTypes.bool,
  products: PropTypes.array,
};
function SearchDialogContent({
  open,
  handleClose,
  handleTextChange,
  searchText,
  isLoading,
  products,
}) {
  const navigate = useRouter();
  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="p-0 sm:max-w-[425px] min-h-[200px] ">
        <DialogHeader>
          <DialogTitle className="relative border-b-2  py-2">
            <div className="cursor-pointer bg-white absolute  z-50 left-2 top-4 rounded-full hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
              <Search className="w-5 h-5" />
            </div>
            <Input
              className="border-none px-12"
              value={searchText}
              onChange={(e) => handleTextChange(e.target.value)}
              placeholder="Search products"
            />
            <div
              className="cursor-pointer bg-white absolute  z-50 right-2 top-4 rounded-full hover:opacity-100 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground"
              onClick={handleClose}
            >
              <X className="w-5 h-5" />
            </div>
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[50vh]">
          <div className="p-2 ">
            <div className="grid gap-4">
              {isLoading && (
                <div className="flex items-center justify-center">
                  <Loader2 className="mr-2 animate-spin" />
                </div>
              )}
              {!isLoading && products.length > 0 && (
                <p className="text-fluid-lg font-medium">Résultas</p>
              )}
              {products.map((product, index) => (
                <div key={index}>
                  <div
                    className="px-4 py-2 w-full rounded-xl border flex flex-row space-x-2 items-center hover:bg-primary/10 hover:border-primary cursor-pointer"
                    onClick={() => {
                      navigate.replace(`/products/${product.id}`);
                    }}
                  >
                    <div className="relative h-[70px] w-[70px]">
                      <Image
                        src={product.image || "/default_image.png"}
                        alt="product"
                        className="object-contain rounded-md"
                        sizes="100vw"
                        fill
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <p
                        title={product.name}
                        className="font-bold text-fluid-lg line-clamp-1"
                      >
                        {product.name}
                      </p>
                      <p className="text-gray-600 text-fluid-sm">
                        {product.product_category.name}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}

export default SearchDialogContent;
