import { useEffect, useState } from "react"
import { YOUTUBE_VIDEOS_API } from "../utils/constant"
import VideoCard from "./VideoCard";
import { Link } from "react-router";



const VideoContainer = () => {
    const [videos, setVideos] = useState([]);
    useEffect(() => {
        getVideos()
    }, [])

    const getVideos = async () => {
        const data = await fetch(YOUTUBE_VIDEOS_API);
        const json = await data.json();
        setVideos(json.items)
        
    }

  return (
    <div className="grid grid-cols-4 relative space-x-4 mt-20 ">
     {videos.map(video => <Link key={video.id} to={`/watch?v=${video.id}`}><VideoCard  info={video} /></Link> )}
    </div>
  )
}

export default VideoContainer
