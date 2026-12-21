
const Shimmer = () => {
  return (
    <div className="w-full min-w-0 animate-pulse">
      {/* Video thumbnail */}
      <div className="aspect-video w-full rounded-xl bg-[#272727]" />

      {/* Video title and channel details */}
      <div className="mt-3 flex gap-3">
        <div className="h-9 w-9 shrink-0 rounded-full bg-[#272727]" />

        <div className="flex w-full flex-col gap-2 pt-1">
          <div className="h-3.5 w-[95%] rounded bg-[#272727]" />
          <div className="h-3.5 w-[70%] rounded bg-[#272727]" />
          <div className="mt-1 h-3 w-[45%] rounded bg-[#272727]" />
        </div>
      </div>
    </div>
  );
};

export default Shimmer;
