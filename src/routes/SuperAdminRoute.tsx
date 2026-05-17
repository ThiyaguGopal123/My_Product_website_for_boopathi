import { createBrowserRouter } from "react-router-dom";
import SuperAdminLayout from "../layout/SuperAdminLayout";
import UserAccess from "../pages/superAdmin/UserAccess";
import ProtectedRoute from "./ProtectedRoute";
import UnAuthorized from "../UnAuthorized";
import PageNotFound from "../PageNotFound";

const SuperAdminRoute = createBrowserRouter([
    {
        path: '/',
        element: (
            <ProtectedRoute role="superAdmin">
                <SuperAdminLayout />
            </ProtectedRoute>
        ),
        children: [
            { path: '', element: <UserAccess />}, 
        ]
    },
    { path: '/unauthorized', element: <UnAuthorized /> },
    {path: '*', element: <PageNotFound/>}
])

export default SuperAdminRoute;