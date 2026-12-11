function Sidebar() {
  return (
    <div className="w-[15vw] min-h-screen bg-black text-white p-5 flex flex-col">

      {/* Logo */}
      <div className="mb-10">
        <h1 className="text-2xl font-bold">
          DASH<span className="text-yellow-400">BOARD..</span>
        </h1>
        <p className="text-white text-xs mt-2">
          Namaskaar  <span className=" text-yellow-400">Swagat</span> Hai aapka 
        </p>
      </div>

      {/* Sidebar Content */}
      <div className="flex-1">

      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800 pt-5">
        <p className="text-gray-500 text-xs text-center">
          Admin Panel v1.0
        </p>
      </div>

    </div>
  );
}

export default Sidebar;