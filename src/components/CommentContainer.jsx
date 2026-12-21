
import { useEffect, useState, useRef, useCallback } from "react";
import Comments from "./Comment";

const CommentContainer = ({ videoId }) => {
  const [commentData, setCommentData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [nextPageToken, setNextPageToken] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

  // Observer jis element ko observe karega
  const observerRef = useRef(null);

  // Duplicate API calls prevent karne ke liye
  const isFetchingRef = useRef(false);

  // Previous video ki request cancel karne ke liye
  const controllerRef = useRef(null);

  // API se comments fetch karna
  const getComment = useCallback(async (pageToken = null) => {
    if (isFetchingRef.current) return;

    isFetchingRef.current = true;
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        part: "snippet,replies",
        videoId: videoId,
        maxResults: "20",
        textFormat: "plainText",
        key: API_KEY,
      });

      // Next page ke liye token
      if (pageToken) {
        params.append("pageToken", pageToken);
      }

      const url = `https://www.googleapis.com/youtube/v3/commentThreads?${params}`;

      const res = await fetch(url, {
        signal: controllerRef.current?.signal,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error?.message || "Failed to fetch comments");
      }

      // Initial comments aur next comments
      setCommentData((prev) =>
        pageToken ? [...prev, ...data.items] : data.items
      );

      // Next page token save karna
      setNextPageToken(data.nextPageToken || null);

      // Agar nextPageToken nahi hai to aur comments nahi hain
      setHasMore(Boolean(data.nextPageToken));

    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
    }
  }, [videoId, API_KEY]);

  // Video change hone par comments reset aur initial fetch
  useEffect(() => {
    controllerRef.current?.abort();

    controllerRef.current = new AbortController();
    isFetchingRef.current = false;

    setCommentData([]);
    setNextPageToken(null);
    setHasMore(true);
    setError(null);

    getComment();

    return () => {
      controllerRef.current?.abort();
    };
  }, [videoId, getComment]);

  // IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (
          entries[0].isIntersecting &&
          hasMore &&
          !loading &&
          nextPageToken
        ) {
          getComment(nextPageToken);
        }
      },
      {
        root: null,
        rootMargin: "200px",
        threshold: 0,
      }
    );

    const currentElement = observerRef.current;

    if (currentElement && hasMore) {
      observer.observe(currentElement);
    }

    return () => {
      observer.disconnect();
    };
  }, [loading, hasMore, nextPageToken, getComment]);

  return (
    <div>
      <div className="my-4 text-xl font-bold text-white sm:text-2xl">
        Comments
      </div>

      {commentData.map((comment) => (
        <Comments key={comment.id} data={comment} />
      ))}

      {/* Observer target */}
      <div ref={observerRef} className="h-10"></div>

      {loading && (
        <h2 className="my-4 text-center text-[#f1f1f1]">
          Loading comments...
        </h2>
      )}

      {error && (
        <div className="my-4 text-center text-[#f1f1f1]">
          <p>Error: {error}</p>
          <button
            onClick={() => getComment(nextPageToken)}
            className="rounded-full bg-[#272727] px-4 py-2 text-sm font-medium text-white hover:bg-[#3f3f3f]"
          >
            Try Again
          </button>
        </div>
      )}

      {!hasMore && commentData.length > 0 && (
        <p className="my-4 text-center text-sm text-[#aaaaaa]">
          No more comments
        </p>
      )}

      {!loading && commentData.length === 0 && !error && (
        <p className="my-4 text-center text-[#f1f1f1]">
          No comments available
        </p>
      )}
    </div>
  );
};

export default CommentContainer;

