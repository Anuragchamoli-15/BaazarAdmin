import { createBrowserRouter } from "react-router";

import LoginPage from "../pages/LogingPage";
import Dashboard from "../pages/Dashboard";
import Adding from "../pages/Adding";
import App from "../App";

const router =  createBrowserRouter ([
    {
        path: '/', element: <App/>, children:[
            {index: true, element: <Dashboard></Dashboard>},
            {path: "/login" , element: <LoginPage></LoginPage>},
            {path: '/adding', element: <Adding></Adding>}
        ]
    },

  
])

export default router