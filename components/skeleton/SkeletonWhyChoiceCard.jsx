import Skeleton from "../ui/skeleton";

export function SkeletonWhyChoiceCard() {
  return (
    <div className="flex flex-row space-x-2 px-4">
      <Skeleton className="h-[25px] w-[25px] rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[25px]" />
        <Skeleton className="h-4 w-[50px]" />
      </div>
    </div>
  );
}
