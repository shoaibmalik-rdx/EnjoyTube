
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Header from './Header'

const Body = () => {
  return (
    <div className='flex gap-x- pt-20 bg-[#0b0c0d'>
        <Header />
 
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Body
