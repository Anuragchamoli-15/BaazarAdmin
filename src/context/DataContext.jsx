import { createContext,useState } from "react";

export const datacontext = createContext()

function datacontextProvider ({children}){
  const [openBar, setOpenBar] = useState(false);

    return(<>
    <datacontext.Provider value={{openBar, setOpenBar}}>
       {children}
    </datacontext.Provider>

    </>)
}

export default datacontextProvider