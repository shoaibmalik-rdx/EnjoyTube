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
    }, 300);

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
    <div className="relative h-16">
      <div className="fixed top-0 left-0 z-10 flex w-full max-w-[1600px] items-center justify-between gap-2 bg-[#0b0c0d] px-3 py-2 sm:px-4 md:left-1/2 md:-translate-x-1/2 md:gap-4">
        {/* Hamburger & n\Name */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-4">
          <div
            className="flex cursor-pointer items-center text-3xl -mt-1"
            onClick={() => dispatch(toggleMenu())}
          >
            ≡
          </div>

          <Link to="/">
          <div className="flex cursor-pointer items-center gap-1">
            <div className="flex h-5 w-7 items-center justify-center rounded-md bg-red-600 sm:h-6 sm:w-8"></div>
            <p className="text-base font-bold text-white sm:text-xl">EnjoyTube</p>
          </div>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="flex min-w-0 flex-1 items-center justify-center gap-2 sm:gap-3 md:mx-4 md:max-w-[700px]">
          <div
            tabIndex={-1}
            onFocus={() => setShowSuggestions(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setShowSuggestions(false);
            }}
            className="relative flex w-full items-center justify-end overflow-visible rounded-full border border-[#303030] bg-[#121212]"
          >
            <form onSubmit={(e) => handleSubmit(e)} className="flex w-full min-w-0 items-center justify-between">
              <input
                onClick={() => setShowSuggestions(true)}
                
                className="w-full min-w-0 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-[#aaaaaa] sm:px-4"
                type="text"
                placeholder="Search"
                value={searchQuerry}
                onChange={(e) => setSearchQuerry(e.target.value)}
              />

              <X
                width={20}
                className="mr-2 shrink-0 cursor-pointer text-[#aaaaaa] hover:text-white"
                onClick={() => setSearchQuerry("")}
              />
            </form>

            <button className="flex shrink-0 items-center rounded-r-full border-l border-[#303030] bg-[#222222] px-3 py-2 text-white hover:bg-[#303030] sm:px-5">
              <Search width={20} className="cursor-pointer" />
            </button>

            {showSuggestioons && (
              <div className="absolute top-12 z-20 w-full overflow-hidden rounded-xl border border-[#303030] bg-[#212121] shadow-xl">
                <ul className="bg-[#212121] py-1 text-white"
                     onClick={() => setShowSuggestions(false)}
                >
                  {searchInfo.map((suggestion) => (
                    <Link
                      key={suggestion} to={`/results/?search_query=${encodeURIComponent(suggestion)}`}                    
                    >
                      <div 
                      
                      className="flex w-full cursor-pointer items-center gap-4 px-4 py-2 text-sm text-white hover:bg-[#3d3e3e]">
                        <Search width={14} />
                        <li>{suggestion}</li>
                      </div>
                    </Link>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="hidden rounded-full bg-[#222222] p-2 text-white hover:bg-[#303030] md:mr-4 md:block">
            <Mic width={20} className="cursor-pointer " />
          </div>
        </div>

        {/* Accounts info & messages */}
        <div className="relative flex shrink-0 items-center gap-2 text-white sm:gap-4">
          <Video width={20} className="hidden sm:block" />
          <p className="hidden sm:block">Create</p>
          <Bell className="sm:block hidden" width={20} />
          <div className="ml-1 rounded-full bg-[#065fd4] px-2.5 py-1 text-sm text-white sm:ml-2 sm:px-3">S</div>
          <div className="absolute -right-1 -top-1 rounded-full bg-[#cc0000] px-1 text-[10px] text-white sm:right-[62px]">
            9+
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
