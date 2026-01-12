import Skeleton from "@/components/ui/skeleton";

function Loading() {
  return (
    <div className="mx-10 md:mx-16 xl:mx-32 ">
      <Skeleton className="h-[170px] my-6" />
    </div>
  );
}

export default Loading;
