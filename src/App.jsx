import "./App.css";
import LoginPage from "./pages/LogingPage";
import { Outlet } from "react-router";
import { useContext } from "react";
import { Logingcontext } from "./context/LogingContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import { datacontext } from "./context/DataContext";


function App() {
  const { isLoging } = useContext(Logingcontext);
  const {openBar} = useContext(datacontext);
  
  return (
    <>
    <div className="flex flex-col  ">
      <div>
        {isLoging ? <Navbar /> : null}
      </div>
      
      <div className="flex overflow-auto">
        {isLoging ? <Sidebar /> : null}
        <main className={`w-full overflow-y-auto flex-1 min-w-0 overflow-y-auto mt-[9vh] transition-all duration-500 ease-in-out ${openBar ? "ml-[12vw]" : "ml-[5vw]"}`}>
          {isLoging ? <Outlet /> : <LoginPage />}
        </main>
      </div>
    </div>
    </>
  );
}

export default App;
