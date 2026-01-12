import Skeleton from "../ui/skeleton";

function SkeletonCheckbox() {
  return (
    <div className="flex items-center space-x-3">
      <Skeleton className="h-4 w-4 rounded-md" />
      <div className="space-y-2">
        {/* <Skeleton className="h-4 w-[250px]" /> */}
        <Skeleton className="h-4 w-[100px]" />
      </div>
    </div>
  );
}

export default SkeletonCheckbox;
