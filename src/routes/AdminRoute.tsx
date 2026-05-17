import { createBrowserRouter } from "react-router-dom"
import ProtectedRoute from "./ProtectedRoute"
import AdminLayout from "../layout/AdminLayout"
import Dashboard from "../pages/Admin/Dashboard"
import ProductUploadSection from "../pages/Admin/ProductUploadSection"
import Inventory from "../pages/Admin/Inventory"
import PageNotFound from "../PageNotFound"
import UnAuthorized from "../UnAuthorized"
import Order from "../pages/Admin/Order"
import Payment from "../pages/Admin/Payment"

const AdminRoute = createBrowserRouter([
    {
        path: '/',
        element: (
            <ProtectedRoute role="Admin">
                <AdminLayout/>
            </ProtectedRoute>
        ),
        children: [
            {path: '', element: <Dashboard/>},
            {path: 'inventory', element: <Inventory/>},
            {path: 'productUpload', element: <ProductUploadSection/>},
            {path: 'order', element: <Order/>},
            {path: 'paymentDetails', element: <Payment/>}
        ]
        
    },
    {path: '/unauthorized', element: <UnAuthorized/>},
    {path: '*', element: <PageNotFound/>}
])
  


export default AdminRoute