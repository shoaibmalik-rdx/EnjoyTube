
import { ThumbsDown, ThumbsUp } from "lucide-react"

const Comments = ({data}) => {
  
  return (
    <div>
      <div className=" w-full flex   gap-x-5  py-3 mt- ">
        <div className=" h-10 w-10 border-2 border-white rounded-full shrink-0">
          <img className="rounded-full h-full w-full" src={data.snippet.topLevelComment.snippet.authorProfileImageUrl} alt="avatar" />
        </div>

        <div className="">
          <h1 className="font-bold text-sm">{data.snippet.topLevelComment.snippet.authorDisplayName}</h1>
          <p className="text-sm my-2">
            {data.snippet.topLevelComment.snippet.textOriginal}
          </p>

          <div className="flex gap-x-5 mt-1">
            <div className="flex gap-x-1 items-center">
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