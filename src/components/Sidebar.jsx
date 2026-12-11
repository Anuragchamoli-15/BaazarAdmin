import {
  Menu,
  ShoppingCartPlus,
  CircleUserRound,
  Settings,
  LogOut,
  House,
  Headset,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";

function Sidebar() {
  const [openBar, setOpenBar] = useState(false);
  const handleBtn = () => {
    console.log("helo");
    setOpenBar(!openBar);
  };
  return (
    <div
      className={` ${openBar ? "w-[12vw]" : "w-[5vw]"} transition-all duration-500 ease-in-out h-[100vh] bg-black text-white p-5 flex flex-col fixed justify-between`}
    >
      {/* top section */}
      <div>
        {/* Sidebar Content */}
        <div className="flex flex-col gap-7 mt-12">
          <span>
            <button onClick={handleBtn} className="cursor-pointer">
              <Menu className="text-yellow-400" />
            </button>
          </span>

          <div className="flex gap-1 items-center">
            <Link to="/home" className="flex items-center gap-3 ">
              <House size={24} className="text-yellow-400 shrink-0" />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
              >
                Wapsi
              </span>
            </Link>
          </div>
          <div className="flex gap-1 items-center">
            <Link to="/home" className="flex items-center gap-3">
              <ShoppingCartPlus
                size={24}
                className="text-yellow-400 shrink-0"
              />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
              >
                Saman jodo
              </span>
            </Link>
          </div>
          <div className="flex gap-1 items-center">
            <Link to="/home" className="flex items-center gap-3">
              <CircleUserRound size={24} className="text-yellow-400 shrink-0" />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
              >
                Grahak
              </span>
            </Link>
          </div>
          <div className="flex gap-1 items-center">
            <Link to="/home" className="flex items-center gap-3">
              <Headset size={24} className="text-yellow-400 shrink-0" />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}
              >
                Seva
              </span>{" "}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Section */}

      <div className="flex flex-col gap-5">
        <div className=" mt-4 mb-4 flex flex-col gap-2.5">

          <div className="flex gap-1 items-center">
            <Link to="/setting" className="flex items-center gap-3">
              <Settings size={20} className="text-yellow-400 shrink-0" />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>Nahi hai</span> 
            </Link>
          </div>

          <div className="flex gap-1 items-center">
            <Link to="/login" className="flex items-center gap-3">
              <LogOut size={20} className="text-yellow-400 shrink-0" />
              <span
                className={`leading-none whitespace-nowrap transition-all duration-300 ease-in-out
               ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
                Dukan-Band
              </span>
            </Link>
          </div>

        </div>

        <div className=" flex items-center gap-5 ">
          <div className="w-[35px] h-[35px] rounded-full overflow-hidden shrink-0">
            <img
              src="/anu.jpg"
              alt="profile"
              className=" object-center w-full h-full"
            />
          </div>



          <div className={`flex flex-col transition-all duration-300 ease-in-out
            ${openBar ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-2"}`}>
            <span className={`leading-none whitespace-nowrap`}>LaLa</span>
            <span className={`leading-none whitespace-nowrap`}>Anurag</span>
          </div>

        </div>

       
        
       
      </div>
    </div>
  );
}

export default Sidebar;
