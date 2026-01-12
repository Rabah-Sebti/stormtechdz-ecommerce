import Skeleton from "../ui/skeleton";

export function SkeletonOrderItem() {
  return (
    <div className="flex items-center justify-between w-full my-2">
      <div className="flex flex-row space-x-2 items-center px-4">
        <div>
          <Skeleton className="h-[50px] w-[50px] rounded-xl" />
        </div>
        <div className="space-y-2">
          <Skeleton className="h-4 w-[100px]" />
        </div>
      </div>
      <Skeleton className="h-4 w-[75px]" />
    </div>
  );
}
