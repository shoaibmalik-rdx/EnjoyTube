import { useEffect, useState } from "react";
import Comments from "./Comment";


const CommentContainer = ({videoId}) => {

  const [commentData, setCommentData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY;

  const url = `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet,replies&videoId=${videoId}&maxResults=100&textFormat=plainText&key=${API_KEY}`

  const getComment = async () => {
    try{
    setLoading(true);
    const res = await fetch(url);
    const data = await res.json();
    setCommentData(data.items)
    console.log(data);
    } catch(err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }


  useEffect(() => {
    getComment();
  }, [])

  if(loading) return <h1>Loading...</h1>
  if(error) return <h1>Error: {error.message}</h1>
  
  return (
    <div>
      <div className="text-2xl font-bold ml-2 my-4">{commentData.length} Comments</div>

      {commentData.map((comment) => <Comments key={comment.id} data={comment} />)}
    </div>
  );
};

export default CommentContainer;
