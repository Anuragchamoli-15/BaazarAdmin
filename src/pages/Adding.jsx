import { useState } from "react";

function Adding() {

    const [img1, setimg1] = useState(null)
    const [img2, setimg2] = useState(null)

  return (
    <>

    <div className="bg-black w-full flex justify-center p-3 items-center">

    
      <div className="bg-black rounded-x shadow-sm  border-l border-l-2 border-yellow-200 p-5  w-full h-[88vh] flex gap-10 ">
        <div className="flex flex-1 flex-col">

        <h2 className="text-xl text-yellow-400 font-bold mb-4">Add New Product</h2>
        {/* Product Title */}
        <div className="mb-4">
          <label className="block text-white text-sm font-semibold mb-2">
            Product Title
          </label>

          <input
            type="text"
            placeholder="Enter product name"
            className="w-full border text-white border-gray-300 rounded-lg p-3 outline-none focus:border-yellow-400"
          />
        </div>

        {/* Brand */}
        <div className="mb-4">
          <label className="block text-white text-sm font-semibold mb-2">Brand</label>

          <input
            type="text"
            placeholder="Enter brand name"
            className="w-full border text-white border-gray-300 rounded-lg p-3 outline-none focus:border-yellow-400"
          />
        </div>

        {/* Description */}
        <div className="mb-5">
          <label className="block text-white text-sm font-semibold mb-2">
            Description
          </label>

          <textarea
            rows="4"
            placeholder="Write product description..."
            className="w-full border text-white border-gray-300 rounded-lg p-3 outline-none resize-none focus:border-yellow-400"
          ></textarea>
        </div>
        </div>
        {/* Product Photo */}
        <div className="flex flex-col flex-1">
          <h1 className="text-white mb-2 text-2xl">Add Images </h1>

        <div className="mb-4 flex gap-3">
           <label htmlFor="img1">
           <input
            hidden type="file" name="imag1" 
            className="text-white" id="img1"
            onChange={(e)=>setimg1(e.target.files[0])}/>
           <img
            src={img1?URL.createObjectURL(img1):"/image.jpg"}
            alt="" className="w-50 h-37.5 " />
           </label>

          <label htmlFor="img2">
           <input
            hidden type="file"
            name="img2"
            id="img2"
            onChange={(e)=>setimg2(e.target.files[0])} />
           <img
            src={img2?URL.createObjectURL(img2):"/image.jpg"}
            alt=""
            className="w-[200px] h-[150px]" />
           </label>

           <label htmlFor="img2">
           <input
            hidden type="file"
            name="img2"
            id="img2"
            onChange={(e)=>setimg2(e.target.files[0])} />
           <img
            src={img2?URL.createObjectURL(img2):"/image.jpg"}
            alt=""
            className="w-[200px] h-[150px]" />
           </label>
        </div>

 

        {/* Buttons */}
        <div className="flex gap-3">
          <button className="flex-1 bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 rounded-lg">
            Add Product
          </button>

          <button className="px-5 bg-white text-black rounded-lg hover:bg-gray-800">
            Cancel
          </button>
        </div>
        </div>
      </div>
       </div>
    </>
  );
}

export default Adding;
