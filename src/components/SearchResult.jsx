
import { Link, useSearchParams } from "react-router";
import { useEffect, useState } from "react";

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

        console.log(data);

        setVideos(data.items || []);

      } catch (err) {
        setError(err.message)
        console.log("Error:", err.message)
      } finally {
        setLoading(false);
      }
    };

    if (searchQuery) {
      fetchVideos();
    }
 
  }, [searchQuery]);

  if (loading) return <h1 className="px-5">Loading...</h1>;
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
            className="w-64 rounded-lg"
            alt="Video thumbnail"
          />

          <div>
            <h2 className="group-hover:text-blue-500">{video.snippet.title}</h2>

            <p className="text-gray-400">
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
