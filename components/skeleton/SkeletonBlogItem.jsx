import Skeleton from "../ui/skeleton";

export function SkeletonBlogItem() {
  return (
    <div className="flex flex-row space-x-2 px-4">
      <div>
        <Skeleton className="h-[50px] w-[50px] rounded-xl" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-[350px]" />
        <Skeleton className="h-4 w-[350px]" />
      </div>
    </div>
  );
}
