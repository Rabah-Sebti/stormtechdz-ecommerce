import Skeleton from "../ui/skeleton";

function SkeletonBestSellerProducts() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
      {Array(4).map((_, index) => (
        <div key={index}>
          <div>
            <Skeleton className="h-[50px] w-[50px] rounded-lg" />
          </div>
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default SkeletonBestSellerProducts;
