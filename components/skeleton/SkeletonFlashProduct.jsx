import Skeleton from "../ui/skeleton";

export default function SkeletonFlashProduct() {
  return (
    <div className="flex flex-row space-x-2 px-4">
      <div>
        <Skeleton className="h-[50px] w-[50px] rounded-lg" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>
    </div>
  );
}
