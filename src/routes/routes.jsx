import { createBrowserRouter } from "react-router";

import LoginPage from "../pages/LogingPage";
import Dashboard from "../pages/Dashboard";
import Adding from "../pages/Adding";
import App from "../App";
import Setting from "../pages/Setting";
import Service from "../pages/Service";
import Customer from "../pages/Customer";
import Home from "../pages/Home";

const router =  createBrowserRouter ([
    {
        path: '/', element: <App/>, children:[
            {index: true, element: <Home></Home>},
            // {index: true, element: <Dashboard></Dashboard>},
            {path: "/login" , element: <LoginPage></LoginPage>},
            {path: '/adding', element: <Adding></Adding>},
            {path: '/setting', element: <Setting></Setting>},
            {path: '/service', element: <Service></Service>},
            {path: '/customer', element: <Customer></Customer>},
        ]
    },

  
])

export default router