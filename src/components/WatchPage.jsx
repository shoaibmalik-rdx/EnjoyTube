import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router";
import {
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  Download,
  MoreHorizontal,
  Share2,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useVideoData } from "../utils/useVideoData";
import CommentContainer from "./CommentContainer";
import Shimmer from "./Shimmer";
import {getTimeAgo, formatViews} from "../utils/getTimeAgo"


const WatchPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [subscribed, setSubscribed] = useState(false);
  const [open, setOpen] = useState(false);

  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, []);

  const { videoData, loading, error } = useVideoData(videoId);

  const { title, channelTitle, description, publishedAt, thumbnails } =
    videoData?.snippet || {};
  const { likeCount, viewCount } = videoData?.statistics || {};
  const setDuration = getTimeAgo(publishedAt)
  const setView = formatViews(viewCount)
  const formatLike = formatViews(likeCount)

  if (error)
    return <p className="text-4xl text-red-700 font-bold">Error: {error}</p>;
  if (loading) return <Shimmer />;

  const pill =
    "flex h-9 shrink-0 items-center gap-2 rounded-full bg-[#272727] px-4 text-sm font-medium text-white transition hover:bg-[#3f3f3f]";

  return (
    <div className="mx-auto mt-4 w-full max-w-6xl px-3 text-white sm:px-5 lg:px-6">
      <div className="w-full aspect-video relative overflow-hidden rounded-xl bg-black">
        <iframe
          className="absolute top-0 left-0 w-full h-full border-0"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&controls=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>

      <div>
        <h1 className="mt-4 break-words text-lg font-semibold text-white sm:text-xl">
          {title}
        </h1>

        <div>
          {/*video detail*/}
          <div className="py-4 text-white">
            <div className="mx-auto w-full">
              {/* Row 1: Channel + Actions */}
              <div className="flex min-w-0 flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                {/* Channel */}
                <div className="flex min-w-0 flex-wrap items-center gap-3">
                  <div className=" shrink-0  overflow-hidden rounded-full bg-[#272727]">
                    <img className="h-14 w-14 object-cover" src={thumbnails?.high?.url} alt="channel-logo" />
                  </div>
                  <div className="min-w-0 leading-tight">
                    <p className="flex flex-wrap items-center gap-1 font-semibold text-white">
                      {channelTitle} 
                      <BadgeCheck size={14} className="text-gray-400" />
                    </p>
                    <p className="text-xs text-[#aaaaaa]">4.5M subscribers</p>
                  </div>
                  <button
                    onClick={() => setSubscribed(!subscribed)}
                    className={`ml-2 h-9 shrink-0 rounded-full px-4 text-sm font-medium transition ${
                      subscribed
                        ? "bg-[#272727] text-white hover:bg-[#3f3f3f]"
                        : "bg-white text-black hover:bg-[#e5e5e5]"
                    }`}
                  >
                    {subscribed ? "Subscribed" : "Subscribe"}
                  </button>
                </div>

                {/* Actions: mobile pe scroll hoga */}
                <div className="flex w-full min-w-0 items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:w-auto lg:max-w-[55%]">
                  <div className="flex h-9 shrink-0 items-center rounded-full bg-[#272727] hover:bg-[#3f3f3f]">
                    <button className="flex h-full items-center gap-2 rounded-l-full px-4 text-sm font-medium hover:bg-[#3f3f3f]">
                      <ThumbsUp size={18} /> {formatLike}
                    </button>
                    <span className="h-5 w-px bg-[#505050]" />
                    <button className="h-full rounded-r-full px-4 hover:bg-[#3f3f3f]">
                      <ThumbsDown size={18} />
                    </button>
                  </div>

                  <button className={`${pill} shrink-0`}>
                    <Share2 size={18} /> Share
                  </button>
                  <button className={`${pill} shrink-0`}>
                    <Download size={18} /> Download
                  </button>
                  <button className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#272727] hover:bg-[#3f3f3f]">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>



              {/* Row 2: Description box */}
              <div
                onClick={() => !open && setOpen(true)}
                className="mt-4 cursor-pointer rounded-xl bg-[#272727] p-3 text-sm text-white transition hover:bg-[#303030] sm:p-4"
              >
                <p className="font-semibold text-white">
                  {setView} views &nbsp; {setDuration}, 2026
                </p>
                <p className="whitespace-pre-line">
                  The operation begins! 🔥
                  {open && (
                    <>
                      <br />
                      {description}
                    </>
                  )}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(!open);
                  }}
                  className="mt-2 flex items-center gap-1 cursor-pointer font-semibold text-white"
                >
                  {open ? "Show less" : "Show more"}
                  {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CommentContainer videoId={videoId} />
    </div>
  );
};

export default WatchPage;
