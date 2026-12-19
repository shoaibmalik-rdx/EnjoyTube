

const VideoCard = ({info}) => {
    if(!info) return
    
    const {snippet, statistics} = info;
    const {channelTitle, title, thumbnails} = snippet;

  return (
    <div>
      
      <img className='rounded-xl mr-3' src={thumbnails.medium.url} alt="thumbnails" />
      <ul className='max-w-72 w-full mt-3'>
        <li className='text-sm mt-3 font-semibold line-clamp-2'>{title}</li>
        <li className='text-[12px] mb-0 mt-2 text-gray-600'>{channelTitle}</li>
        <li className='text-[12px] mb-8 text-gray-600'>{statistics.viewCount} views</li>
      </ul>

    </div>
  )
};



export default VideoCard
