import { createContext, useState } from "react";

export const  Logingcontext = createContext()

function LogingProvider  ({children}){

    const[isLoging , setIsLoging] = useState(false)
    const [loginData, setLoginData] = useState({
        email: "anurag@gmail.com",
        password: "anurag"
    })

    return(
        <>
        <Logingcontext.Provider value={{loginData,setLoginData,isLoging , setIsLoging}}>
            {children}
        </Logingcontext.Provider>
        </>
    )
}

export default LogingProvider