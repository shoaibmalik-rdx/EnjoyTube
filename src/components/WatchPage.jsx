import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { closeMenu } from "../utils/appSlice";
import { useSearchParams } from "react-router";
import { BadgeCheck, ChevronDown, ChevronUp, Download, MoreHorizontal, Share2, ThumbsDown, ThumbsUp } from "lucide-react";
import { useVideoData } from "../utils/useVideoData";
import CommentContainer from "./CommentContainer";
const WatchPage = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const [subscribed, setSubscribed] = useState(false);
  const [open, setOpen] = useState(false);

  const videoId = searchParams.get("v");

  useEffect(() => {
    dispatch(closeMenu());
  }, []);


  const {videoData, loading, error} = useVideoData(videoId);

  const {title, channelTitle, thumbnails, description, publishedAt} = videoData?.snippet || {};
  const {likeCount, viewCount} = videoData?.statistics || {};

  if(error) return <p className="text-4xl text-red-700 font-bold">Error: {error}</p>
  if(loading) return <p className="text-4xl font-bold">Loading</p>
  

/*   const getVideoDet = async () => {
    try{
      const videoDetail = await fetch(
      `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`,
    );
    const data = await videoDetail.json();
    console.log(data?.items[0]);
    
    setVideoData(data?.items[0]);
    }
    catch(err) {
      console.log(err.message, "shoaib malikkkkkkkkkkk");
    }
  };

  useEffect(() => {
    getVideoDet();
  }, []);
 */


//  const { channelTitle, title, description } = videoData?.snippet || {}


  const pill =
    "flex items-center gap-2 px-4 h-9 rounded-full bg-[#1d2021] hover:bg-white/20 text-sm font-medium transition";
 

  return (
    <div className="mt-4 ml-5 max-w-6xl">
      <div className=" rounded-2xl bg-red-400 ">
        <iframe
          className="rounded-2xl"
          width="1100"
          height="600"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>
      </div>


      
      <div>
        <h1 className="font-semibold text-xl mt-4">{title}</h1>

        <div>
          {/* Common pill button style (YouTube jaisa) */}
          <div className=" text-white py-4">
            <div className="w-full mx-auto">
              {/* Row 1: Channel + Actions */}
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                {/* Channel */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white text-black grid place-items-center text-xs font-bold">
                    {channelTitle}
                  </div>
                  <div className="leading-tight">
                    <p className="flex items-center gap-1 font-semibold">
                      {channelTitle}
                      <BadgeCheck size={14} className="text-gray-400" />
                    </p>
                    <p className="text-xs text-gray-400">4.5M subscribers</p>
                  </div>
                  <button
                    onClick={() => setSubscribed(!subscribed)}
                    className={`ml-2 px-4 h-9 rounded-full text-sm font-medium transition ${
                      subscribed
                        ? "bg-white/10 hover:bg-white/20"
                        : "bg-white text-black hover:bg-gray-200"
                    }`}
                  >
                    {subscribed ? "Subscribed" : "Subscribe"}
                  </button>
                </div>

                {/* Actions: mobile pe scroll hoga */}
                <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
                  <div className="flex items-center rounded-full bg-[#1d2021] hover:bg-white/20 h-9 shrink-0">
                    <button className="flex items-center gap-2 px-4 h-full rounded-l-full hover:bg-white/20 text-sm font-medium">
                      <ThumbsUp size={18} /> {likeCount}
                    </button>
                    <span className="w-px h-5 bg-white/20" />
                    <button className="px-4 h-full rounded-r-full hover:bg-white/20">
                      <ThumbsDown size={18} />
                    </button>
                  </div>

                  <button className={`${pill} shrink-0`}>
                    <Share2 size={18} /> Share
                  </button>
                  <button className={`${pill} shrink-0`}>
                    <Download size={18} /> Download
                  </button>
                  <button className="w-9 h-9 shrink-0 rounded-full bg-[#1d2021] hover:bg-white/20 grid place-items-center">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>

              {/* Row 2: Description box */}
              <div
                onClick={() => !open && setOpen(true)}
                className="mt-4 rounded-xl bg-[#1d2021] p-3 text-sm cursor-pointer hover:bg-white/15 transition"
              >
                <p className="font-semibold">{viewCount} views &nbsp; {publishedAt}, 2026</p>
                <p className={`mt-1 ${open ? "" : "line-clamp-2"}`}>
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
                  className="mt-2 flex items-center gap-1 font-semibold"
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
