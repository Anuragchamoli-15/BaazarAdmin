import './App.css'
import LoginPage from './pages/LogingPage'
import { Outlet } from 'react-router'
import { useContext } from 'react'
import { Logingcontext } from './context/LogingContext'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
 

function App() {
    const {isLoging} = useContext(Logingcontext)
  return (
    <> 

       {isLoging? <Navbar/>:null}
       {isLoging? <Outlet/>: <LoginPage/>}
    </>
  )
}

export default App
