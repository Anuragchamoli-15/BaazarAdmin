import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router";

function Dashboard (){
    return(<>


     <div className="flex flex-col min-h-screen">
        <Navbar />

        <div className="flex flex-1 min-h-0">
          <Sidebar />

          <main
            className={`flex-1 min-w-0 overflow-y-auto mt-[9vh] transition-all duration-500 ease-in-out ${
              openBar ? "ml-[12vw]" : "ml-[5vw]"}`}>
            <Outlet />
          </main>
        </div>
      </div>

    </>)
}

export default Dashboard;