
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Header from './Header'

const Body = () => {
  return (
    <div className='flex gap-x- pt-20 bg-black'>
        <Header />
 
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Body
