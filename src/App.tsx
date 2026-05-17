import { useEffect, useMemo, useState } from "react"
import Loader from "./loader/Loader"
import { RouterProvider } from "react-router-dom"
import { useAppDispatch, useAppSelector } from "./store/hook"
import { setUser } from "./store/slices/AuthSlice"
import AuthRoute from "./routes/AuthRoute"
import SuperAdminRoute from "./routes/SuperAdminRoute"
import AdminRoute from "./routes/AdminRoute"

const App = () => {

  const userRole = useAppSelector(state => state.userDetails.userRole)
  const dispatch = useAppDispatch()
  console.log(userRole)

  
  const [isLoading, setIsLoading] = useState<boolean>(true) // for loader

  // useEffect for initial orgDetails fetch
  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false)
      dispatch(setUser("superAdmin"))
    }, 1000);
  }, [userRole])


  const roleRoutes = useMemo(() => {
    if (!userRole) return AuthRoute;

    // condition to check who is logged in. If userRole === 'Admin' means Adminroute is done
    const routingMap: Record<string, any> = {
      superAdmin: SuperAdminRoute,
      Admin: AdminRoute,
    }

    return routingMap[userRole] || AuthRoute

  }, [userRole])

  return (
    <div>
      {isLoading &&

        // Loader Section
        <div className="flex items-center justify-center">
          <Loader />
        </div>
      }
      {
        !isLoading && <RouterProvider router={roleRoutes} />
      }
    </div>
  )
}

export default App