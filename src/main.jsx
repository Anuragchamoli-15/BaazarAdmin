import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import router from './routes/routes.jsx'

//local imports
import LogingProvider from './context/LogingContext.jsx'

createRoot(document.getElementById('root')).render(
    <LogingProvider>
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
    </LogingProvider>
)
