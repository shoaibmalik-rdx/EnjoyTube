
import { ThumbsDown, ThumbsUp } from "lucide-react"
import { getTimeAgo } from "../utils/getTimeAgo";

const Comments = ({data}) => {
  const setDuration = getTimeAgo(data?.snippet?.topLevelComment?.snippet?.publishedAt)
  return (
    <div>
      <div className="flex w-full min-w-0 items-start gap-3 py-3 text-white sm:gap-4 sm:py-4">
        <div className="h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#3f3f3f] sm:h-10 sm:w-10">
          <img className="h-full w-full rounded-full object-cover" src={data.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="avatar" />
        </div>

        <div className="min-w-0 flex-1">
         <div className="flex gap-x-3 items-center">
           <h1 className="break-words text-sm font-semibold text-white">{data.snippet.topLevelComment.snippet.authorDisplayName}</h1>
          <p className="text-gray-900 text-[11px]">{setDuration}</p>

         </div>

          <p className="my-2 whitespace-pre-wrap break-words text-sm leading-6 text-[#f1f1f1]">
            {data.snippet.topLevelComment.snippet.textOriginal}
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[#aaaaaa]">
            <div className="flex items-center gap-1">
              <ThumbsUp width={14} />
              <p className="text-sm">{data.snippet.topLevelComment.snippet.likeCount}</p>
            </div>
            <ThumbsDown width={14} />
            <p className="text-sm">Reply</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Comments
