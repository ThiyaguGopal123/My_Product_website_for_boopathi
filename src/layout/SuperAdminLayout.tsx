import { Outlet } from "react-router-dom"
import SideBar from "../global/SideBar"
import Topbar from "../global/Topbar"

const SuperAdminLayout = () => {
  return (
    <div>
        <SideBar/>
        <Topbar/>
        <Outlet/>
    </div>
  )
}

export default SuperAdminLayout