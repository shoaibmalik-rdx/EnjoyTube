import { useEffect, useState } from "react";

const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;


export const useVideoData = (videoId) => {
    const [videoData, setVideoData] = useState(null);
    const [loading, setLoading] = useState();
    const [error, setError] = useState();

    useEffect(() => { 
        const fetchVideo = async () => {
            try {
                setLoading(true);
                setError(null)
                const res = await fetch(
                    `https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_KEY}`,
                );
                const data = await res.json();
                if (!res.ok) throw new Error(data?.error?.message || "API Error")
                setVideoData(data.items?.[0] ?? "null");
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        };
        fetchVideo()
    }, [videoId])

    return { videoData, loading, error }

}

