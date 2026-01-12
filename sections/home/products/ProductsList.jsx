"use client";
import PropTypes from "prop-types";
import InfiniteScroll from "react-infinite-scroll-component";
import { useSelector } from "@/redux/store";
import SkeletonProductCard from "@/components/skeleton/SkeletonProductCard";
import ProductCard from "../main/ProductCard";

ProductsList.propTypes = {
  products: PropTypes.array,
  fetchData: PropTypes.func,
  hasNextPage: PropTypes.bool,
};
function ProductsList({ products, fetchData, hasNextPage }) {
  const { isLoading } = useSelector((state) => state.product);
  return (
    <>
      {products.length === 0 && isLoading && (
        <div className="px-2 py-2 grid gap-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-6">
          {[...Array(5)].map((_, index) => (
            <SkeletonProductCard key={index} />
          ))}
        </div>
      )}
      <div className="h-min">
        <InfiniteScroll
          dataLength={products.length}
          next={fetchData}
          hasMore={hasNextPage}
        >
          <div className="px-2 py-2 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-4 mt-6">
            {products.map((item, index) => (
              <ProductCard key={index} product={item} />
            ))}
          </div>
        </InfiniteScroll>
      </div>
    </>
  );
}

export default ProductsList;
