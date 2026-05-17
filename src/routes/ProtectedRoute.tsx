import { Navigate } from "react-router-dom"
import { useAppSelector } from "../store/hook"
import type { JSX } from "react"

interface props{
    role: 'superAdmin' | 'Admin',
    children: JSX.Element
}

const ProtectedRoute = ({role, children}:props) => {

  const userRole = useAppSelector(state=> state.userDetails.userRole)

  if(userRole !== role)
  {
    return <Navigate to={'/unauthorized'} />
  }
  return (
    <div>
        {children}
    </div>
  )
}

export default ProtectedRoute