import Skeleton from "../ui/skeleton";

export function SkeletonHeader() {
  return (
    <div className="h-[520px] w-full">
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <div className="absolute inset-0 w-[60%] top-[50%] ml-12 z-10">
        <Skeleton className="h-4 w-[30%]" />
        <Skeleton className="h-4 w-[70%] mt-2" />
      </div>
    </div>
  );
}
