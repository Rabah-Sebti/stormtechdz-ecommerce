import Skeleton from "../ui/skeleton";

function SkeletonAboutItem() {
  return (
    <div className="">
      <Skeleton className="h-[50px] w-[50px] items-center text-center mx-auto" />
      <div className="space-y-2 mt-2">
        <Skeleton className="h-2 w-full " />
        <Skeleton className="h-2 w-full " />
        <Skeleton className="h-2 w-full " />
      </div>
    </div>
  );
}

export default SkeletonAboutItem;
