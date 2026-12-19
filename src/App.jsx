import Body from "./components/Body"
//import Header from "./components/Header"
import { Provider } from "react-redux"
import store from "./utils/store"
import WatchPage from "./components/WatchPage"
import VideoContainer from "./components/VideoContainer"
import { createBrowserRouter, RouterProvider } from "react-router"
import SearchResult from "./components/SearchResult"
const App = () => {
  
  const appRouter = createBrowserRouter([
   {
     path: "/",
     element: <Body />,
      children: [
        {
          path: "/",
          element: <VideoContainer /> 
        },
        {
          path: "/watch",
          element: <WatchPage />
        },
       {
          path: "/results",
          element: <SearchResult />
        }
      ]
   }
  ])

  return(
    <Provider store={store}>
      <div className="bg-[#0b0c0d] text-white max-w-[1600px] w-full mx-auto">


        <RouterProvider router={appRouter} />

      </div>
    </Provider>

    /* 
      HEAD
      BODY
      SIDEBAR
        - MENU ITEMS
      MAIN CONTAINER  
        - BUTTON LIST
        - VIDEO CONTAINER
        - VIDEO CARD
      WATCHING PAGE 
       - VIDEO
       - VIDEO DETAIL 
       - COMMMENTS  
    */

  )
}

export default App