
import { useCallback, useEffect, useRef, useState } from "react";
import { YOUTUBE_VIDEOS_API } from "../utils/constant";
import VideoCard from "./VideoCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router";

const VideoContainer = () => {
  const [videos, setVideos] = useState([]);
  const [nextPageToken, setNextPageToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState("");

  const observerRef = useRef(null);
  const loadingRef = useRef(false);

  const getVideos = useCallback(async (pageToken = "") => {
    if (loadingRef.current || (!pageToken && !hasMore)) return;

    loadingRef.current = true;
    setLoading(true);
    setError("");

    try {
      // Keep the existing mostPopular endpoint and add pageToken for later pages.
      const url = new URL(YOUTUBE_VIDEOS_API);
      if (pageToken) {
        url.searchParams.set("pageToken", pageToken);
      } else {
        url.searchParams.delete("pageToken");
      }

      const response = await fetch(url.toString());
      if (!response.ok) {
        throw new Error(`YouTube API request failed: ${response.status}`);
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error.message || "YouTube API error");
      }

      const newVideos = data.items || [];

      // First page replaces the list; next pages append to it.
      setVideos((previous) =>
        pageToken ? [...previous, ...newVideos] : newVideos
      );

      setNextPageToken(data.nextPageToken || "");
      setHasMore(Boolean(data.nextPageToken));
    } catch (err) {
      setError(err.message || "Could not load videos.");
    } finally {
      loadingRef.current = false;
      setLoading(false);
    }
  }, [hasMore]);

  // Fetch the first page on mount.
  useEffect(() => {
    getVideos();
  }, []);



  useEffect(() => {
    const target = observerRef.current;
    if (!target || !nextPageToken || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !loadingRef.current) {
          getVideos(nextPageToken);
        }
      },
      { root: null, rootMargin: "300px", threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [nextPageToken, hasMore, loading, getVideos]);


  return (
    <div className="relative min-h-screen w-full min-w-0 bg-[#0f0f0f] px-3 pb-6 text-white sm:px-4 lg:px-5">
      <div className="grid grid-cols-1 gap-x-4 gap-y-7 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-3 xl:grid-cols-4">
        {videos.map((video) => (
          <Link
            key={video.id}
            to={`/watch?v=${video.id}`}
            className="block min-w-0"
          >
            <VideoCard info={video} />
          </Link>
        ))}

        {/* Show skeleton cards on first load and while loading another page. */}
        {loading &&
          Array.from({ length: videos.length === 0 ? 8 : 4 }).map((_, index) => (
            <Shimmer key={`shimmer-${index}`} />
          ))}
      </div>

      <div ref={observerRef} className="py-8 text-center">
        {!loading && error && (
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm text-red-400">{error}</p>
            <button
              type="button"
              onClick={() => getVideos(nextPageToken)}
              className="rounded-lg bg-[#272727] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#3f3f3f]"
            >
              Try again
            </button>
          </div>
        )}

        {!loading && !error && videos.length === 0 && (
          <p className="text-sm text-[#aaaaaa]">No videos found.</p>
        )}

        {!loading && !hasMore && videos.length > 0 && (
          <p className="text-sm text-[#aaaaaa]">No more videos available.</p>
        )}
      </div>
    </div>
  );
};

export default VideoContainer;


