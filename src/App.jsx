import "./App.css";
// import { Outlet } from "react-router";
import { useContext } from "react";
import { Logingcontext } from "./context/LogingContext";
// import { datacontext } from "./context/DataContext";
import Dashboard from "./pages/Dashboard";
import LoginPage from "./pages/LogingPage";

function App() {
  const { isLoging } = useContext(Logingcontext);
  // const { openBar } = useContext(datacontext);

  return <>

         {
         isLoging?
         <Dashboard/>: <LoginPage/>
         }

  </>;
}

export default App;
