import './App.css'
import LoginPage from './pages/LogingPage'
import { Outlet } from 'react-router'
import { useContext } from 'react'
import { Logingcontext } from './context/LogingContext'
 

function App() {
    const {isLoging} = useContext(Logingcontext)
  return (
    <>
       {isLoging? <Outlet/>: <LoginPage/>}
    </>
  )
}

export default App
