
import { Outlet } from 'react-router'
import Sidebar from './Sidebar'
import Header from './Header'

const Body = () => {
  return (
    <div className='flex gap-x- '>
        <Header />
 
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default Body
