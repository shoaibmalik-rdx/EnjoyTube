import { Search, X, Mic, Video, Bell } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import { useEffect, useState } from "react";
import { YOUTUBE_SEARCH_API } from "../utils/constant";
import { cacheResults } from "../utils/searchSlice";
import { Link, useNavigate } from "react-router";

const Header = () => {
  const dispatch = useDispatch();
  const [searchQuerry, setSearchQuerry] = useState("");
  const [searchInfo, setSearchInfo] = useState([]);
  const [showSuggestioons, setShowSuggestions] = useState(false);
  const navigate = useNavigate();
  const searchCache = useSelector((store) => store.search);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchCache[searchQuerry]) setSearchInfo(searchCache[searchQuerry]);
      else getSearchSuggestions();
    }, 200);

    return () => {
      clearTimeout(timer);
    };
  }, [searchQuerry]);

  const getSearchSuggestions = async () => {
    try {
      const data = await fetch(YOUTUBE_SEARCH_API + searchQuerry);
      const json = await data.json();
      setSearchInfo(json[1]);
      dispatch(
        cacheResults({
          [searchQuerry]: json[1],
        }),
      );
    } catch (err) {
      console.log(err, "ye error hai bachhe");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuggestions(false);
    navigate(`/results/?search_query=${searchQuerry} `)
  }

  return (
    <div className="relative h-15">
      <div className="flex fixed top-0 z-10 w-full max-w-[1600px] justify-between bg-black mx-auto px-4 py-3 items-center">
        {/* Hamburger & n\Name */}
        <div className="flex space-x-4  items-center">
          <div
            className="text-3xl -mt-1 cursor-pointer items-center flex"
            onClick={() => dispatch(toggleMenu())}
          >
            ≡
          </div>

          <Link to="/">
          <div className="flex space-x-1 cursor-pointer items-center">
            <div className="bg-red-500 h-6 w-8 rounded-lg"></div>
            <p className="text-white text-xl font-bold">EnjoyTube</p>
          </div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex max-w-[700px] w-full md:justify-center justify-end md:space-x-5  items-center md:mx-4">
          <div
            tabIndex={-1}
            onFocus={() => setShowSuggestions(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setShowSuggestions(false);
            }}
            className="flex w-full relative bg-purple-500 md:border-[1px] justify-end border-0 border-[#7c7366] rounded-3xl items-center"
          >
            <form onSubmit={(e) => handleSubmit(e)} className="w-full md:flex hidden  justify-between items-center">
              <input
                onClick={() => setShowSuggestions(true)}
                
                className=" w-full py- px-4 border-none outline-none placeholder:text-[#7c7366] "
                type="text"
                placeholder="Search"
                value={searchQuerry}
                onChange={(e) => setSearchQuerry(e.target.value)}
              />

              <X
                width={20}
                className="mr-2 cursor-pointer"
                onClick={() => setSearchQuerry("")}
              />
            </form>

            <button className="px-5 md:border-l-[1px] border-none py-2 flex items-center md:bg-transparent rounded-r-full border-solid border-[#7c7366]">
              <Search width={20} className="cursor-pointer" />
            </button>

            {showSuggestioons && (
              <div className="w-full bg-[#191b1c] absolute overflow-hidden top-13 rounded-2xl">
                <ul className="bg-red-400"
                     onClick={() => setShowSuggestions(false)}
                >
                  {searchInfo.map((suggestion) => (
                    <Link
                      key={suggestion} to={`/results/?search_query=${encodeURIComponent(suggestion)}`}                    
                    >
                      <div 
                      
                      className="flex gap-x-4 cursor-pointer px-4 py-2 hover:bg-[#3d3e3e] w-full">
                        <Search width={14} />
                        <li>{suggestion}</li>
                      </div>
                    </Link>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-[#312e29] py-2 px-3 mr-4 md:block hidden rounded-full">
            <Mic width={20} className="cursor-pointer " />
          </div>
        </div>

        {/* Accounts info & messages */}
        <div className="flex gap-x-4 items-center relative">
          <Video width={20} className="sm:block hidden" />
          <p className="sm:block hidden">Create</p>
          <Bell width={20} />
          <div className="bg-cyan-400 px-3 py-1 rounded-full ml-2">S</div>
          <div className="absolute top-0 right-[62px]  px-1 bg-red-500 rounded-full text-[10px]">
            9+
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
