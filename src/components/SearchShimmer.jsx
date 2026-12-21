
const SearchShimmer = () => {
  return (
    <div className="w-full animate-pulse space-y-6">

      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="flex w-full flex-col gap-3 sm:flex-row sm:gap-5"
        >
          {/* Thumbnail */}
          <div className="aspect-video w-full shrink-0 rounded-xl bg-[#272727] sm:w-[360px]" />

          {/* Video Details */}
          <div className="flex flex-1 gap-3 px-1 sm:pt-1">

            {/* Channel Logo */}
            <div className="h-9 w-9 shrink-0 rounded-full bg-[#272727] sm:hidden" />

            <div className="flex w-full flex-col gap-3">

              {/* Title */}
              <div className="h-4 w-[95%] rounded bg-[#272727]" />
              <div className="h-4 w-[65%] rounded bg-[#272727]" />

              {/* Views and Upload Time */}
              <div className="h-3 w-[45%] rounded bg-[#272727]" />

              {/* Channel Name */}
              <div className="h-3 w-[35%] rounded bg-[#272727]" />

              {/* Description */}
              <div className="hidden flex-col gap-2 sm:flex">
                <div className="h-3 w-[90%] rounded bg-[#272727]" />
                <div className="h-3 w-[75%] rounded bg-[#272727]" />
              </div>

            </div>
          </div>
        </div>
      ))}

    </div>
  );
};

export default SearchShimmer;