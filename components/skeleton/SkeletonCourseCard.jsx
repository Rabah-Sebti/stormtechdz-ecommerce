import Skeleton from "../ui/skeleton";

export function SkeletonCourseCard() {
  return (
    <div className="flex flex-col space-y-3">
      <Skeleton className="h-[125px] w-full rounded-xl" />
      <div className="space-y-2">
        <Skeleton className="h-4 w-[250px]" />
        <Skeleton className="h-4 w-[200px]" />
      </div>
      {/* <div className="mt-2 flex flex-row space-x-1 ">
        <Skeleton className="w-[70%] h-[32px] " />
        <Skeleton className="h-[32px] w-[30%]" />
      </div> */}
    </div>
  );
}
