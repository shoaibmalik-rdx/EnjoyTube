
import { Link, useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import { getTimeAgo } from "../utils/getTimeAgo";
import SearchShimmer from "./SearchShimmer";

const SearchResult = () => {

  const [searchParams] = useSearchParams();

  const searchQuery = searchParams.get("search_query");

  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {

    const fetchVideos = async () => {
      try {
        setLoading(true);

        const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

        const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(searchQuery)}&type=video&maxResults=40&key=${API_KEY}`;
        const response = await fetch(url);
        const data = await response.json();
        setVideos(data.items || []);

      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) {
      fetchVideos();
    }
 
  }, [searchQuery]);

  if (loading) return <SearchShimmer />
  if(error) return <h1 className="px-5 text-4xl font-bold text-red-600 ">Error: Something went wrong {error}</h1>
  
  return (
    <div className="px-5">

      <h1 className="text-white mb-5">
        Search results for: {searchQuery}
      </h1>

      {videos.map((video) => (

        <Link
          key={video.id.videoId || video.id.channelId}
          to={`/watch?v=${video.id.videoId || video.id.channelId}`}
>
          <div
          className="flex gap-4 mb-5 text-white group">

          <img
            src={video.snippet.thumbnails.medium.url}
            className="sm:max-w-64 max-w-36 w-full rounded-lg"
            alt="Video thumbnail"
          />

          <div>
            <h2 className="group-hover:text-blue-500 line-clamp-3 md:text-base text-sm">{video.snippet.title}</h2>

            <p className="text-sm text-gray-500 my-2">{getTimeAgo(video?.snippet?.publishedAt)}</p>

            <p className="text-gray-400 text-sm">
              {video.snippet.channelTitle} 
            </p>

          </div>

          </div>


        </Link>

      ))}

    </div>
  );
};

export default SearchResult;
