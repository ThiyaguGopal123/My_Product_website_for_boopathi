import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Auth/Login";
import PageNotFound from "../PageNotFound";

const AuthRoute = createBrowserRouter([
    {path: '/', element: <Login/>},
    {path: '*', element: <PageNotFound/>}
])

export default AuthRoute