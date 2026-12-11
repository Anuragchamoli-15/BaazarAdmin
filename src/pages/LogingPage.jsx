import { useContext, useState } from "react";
import { Logingcontext } from "../context/LogingContext";
import { useNavigate } from "react-router";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const {loginData,setIsLoging} = useContext(Logingcontext)

  
   const navigate = useNavigate()
 
  const handleLogin = (e) => {
    e.preventDefault();
    console.log("Login submitted");
    if(loginData.email === email && loginData.password === password){
       console.log("admin match")
       setIsLoging(true)
      navigate('/')
       
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 gap-100">
      {/* <div className="w-full max-w-5xl min-h-[600px] bg-white rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"> */}
        {/* Left Section */}

        <div className="h-[100%]   text-white p-8 md:p-12 flex flex-col  relative overflow-hidden">
          <div className="relative z-10 mb-25">
            <h1 className="text-2xl font-bold">
              LaLa<span className="text-yellow-400">PANEL.</span>
            </h1>
          </div>


          <div className="relative z-10 my-2 md:my-0">
                {/* <div className="w-16 h-16  rounded-2xl flex items-center justify-center mb-7"> */}
                <span className="text-yellow-400 text-7xl font-bold">शुक्र</span>
              {/* </div> */}
            <div className="flex gap-1.5 mb-10 mt-6">
              <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">B</span>
              </div>
              <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">A</span>
              </div>
               <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">A</span>
              </div>
               <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">Z</span>
              </div>
               <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">A</span>
              </div>
               <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center ">
                <span className="text-black text-3xl font-bold">R</span>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
              Manage your
              <span className="text-yellow-400"> Baazar...</span>
            </h2>
          </div>

          <span className="text-2xl font-bold">Uthao maal raste se </span><span className="text-2xl font-bold text-yellow-400">Or becho saste me...</span>
        </div>

        {/* Right Section */}

        <div className="p-6 sm:p-10 md:p-12 flex flex-col justify-center bg-yellow-500 rounded-3xl">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-8">
              <p className="text-black   text-sm uppercase tracking-widest mb-3 font-bold">
                Swagat Hai.. <span className="text-white bg-black">LaLa</span>
              </p>

              <h2 className="text-3xl font-bold text-black">LaLa <span className="text-white border border-black bg-black rounded-[5px]">Login</span></h2>

              <p className="text-black mt-2 font-semibold">
                Please enter your credentials to access your account.
              </p>
            </div>

            <form onSubmit={handleLogin}>
              {/* Email */}

              <div className="mb-5">
                <label className="block text-m font-semibold text-black mb-2">
                  Email Address
                </label>

                <input
                  onChange={(e) => {setEmail(e.target.value)}}
                  type="email"
                  placeholder="admin@example.com"
                  required
                    className="w-full px-4 py-3.5 pr-20 rounded-xl text-black border border-black outline-none focus:ring-2 focus:ring-black transition"
                />
              </div>

              {/* Password */}

              <div className="mb-5">
                <div className="flex justify-between mb-2">
                  <label className="text-m font-semibold text-black">
                    Password
                  </label>

                  
                </div>

                <div className="relative">
                  <input
                    onChange={(e) => {setPassword(e.target.value)}}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    required
                    className="w-full px-4 py-3.5 pr-20 rounded-xl text-black border border-black outline-none focus:ring-2 focus:ring-black transition"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-black "
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {/* Remember Me */}

              <div className="flex items-center gap-2 mb-7">
               
              </div>

              {/* Login Button */}

              <button
                type="submit"
                className="w-full bg-black hover:bg-[#F7E7CE] hover:text-black text-white  font-bold py-4 rounded-xl transition-all duration-300 shadow-lg shadow-black-100"
              >
                Sign In to Dashboard →
              </button>
            </form>

            
          </div>
        </div>
      </div>
    // </div>
  );
}

export default LoginPage;
