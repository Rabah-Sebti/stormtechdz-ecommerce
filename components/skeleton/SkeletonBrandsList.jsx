import Skeleton from "../ui/skeleton";

export default function SkeletonBrandsList() {
  return (
    <div className="w-full">
      <div className="md:basis-1/2 lg:basis-1/3">
        <Skeleton className="h-[90px] w-[160px] rounded-xl" />
      </div>
    </div>
  );
}
