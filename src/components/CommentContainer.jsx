import { ThumbsDown, ThumbsUp } from "lucide-react"


const commentData = [
  {
    name: "Shoaib Malik",
    text: "hello baccho kaise ho kya haal chaal",
    replies: [],
  },
  {
    name: "Shoaib Malik",
    text: "hello baccho kaise ho kya haal chaal",
    replies: [],
  },
  {
    name: "Shoaib Malik",
    text: "hello baccho kaise ho kya haal chaal",
    replies: [
      {
        name: "Shoaib Malik",
        text: "hello baccho kaise ho kya haal chaal",
        replies: [
          {
            name: "Shoaib Malik",
            text: "hello baccho kaise ho kya haal chaal",
            replies: [],
          },
        ],
      },
    ],
  },
  {
    name: "Shoaib Malik",
    text: "hello baccho kaise ho kya haal chaal",
    replies: [],
  },
  {
    name: "Shoaib Malik",
    text: "hello baccho kaise ho kya haal chaal",
    replies: [],
  },
];


const Comment = ({data}) => {
  return (
    <div>
      <div className=" w-full flex items-center gap-x-3 px-3 py-3 mt- ">
        <div className="bg-cyan-400 px-3 py-1 h-max w-max rounded-full ml-2">
          S
        </div>
        <div>
          <h1 className="font-bold">{data.name}</h1>
          <p className="text-sm">
            {data.text}
          </p>

          <div className="flex gap-x-5 mt-1">
            <div className="flex gap-x-1 items-center">
              <ThumbsUp width={14} />
              <p className="text-sm">10</p>
            </div>
            <ThumbsDown width={14} />
            <p className="text-sm">Reply</p>
          </div>
        </div>

      </div>
    </div>
  );
};


const CommentList  = ({comments}) => {
  return comments.map((comment, index) => <Comment key={index} data={comment} />)
  
};

const CommentContainer = () => {
  return (
    <div>
      <div className="text-2xl font-bold mb-2">Comments</div>
      <CommentList comments={commentData} />
    </div>
  );
};

export default CommentContainer;
