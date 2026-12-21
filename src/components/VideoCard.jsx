import { formatViews, getTimeAgo } from "../utils/getTimeAgo";

const VideoCard = ({ info }) => {
  if (!info) return null;

  const { snippet, statistics } = info;
  const { channelTitle, title, thumbnails, publishedAt } = snippet;


  const setViews = formatViews(Number(statistics.viewCount));
  const videoTime = getTimeAgo(publishedAt);

  return (
    <div className="group w-full min-w-0 cursor-pointer">
      <img
        className="block aspect-video w-full rounded-xl object-cover"
        src={thumbnails.medium.url}
        alt="thumbnails"
      />

      <ul className="mt-3 w-full min-w-0">
        <li className="line-clamp-2 text-sm font-semibold leading-5 text-white sm:text-base">
          {title}
        </li>
        <li className="mt-2 truncate text-xs text-[#aaaaaa]">{channelTitle}</li>
        <div className="flex gap-x-3">
          <li className="mt-1 mb-4 text-xs text-[#aaaaaa]">
            {<p>{setViews} views</p>}
          </li>
          <li className="mt-1 mb-4 text-xs text-[#aaaaaa]">
            {<p>{videoTime}</p>}
          </li>
        </div>
      </ul>
    </div>
  );
};

export default VideoCard;