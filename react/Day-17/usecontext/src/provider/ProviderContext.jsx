import { useState } from "react";
import TheamContext from "../context/TheamContext";

const ProviderContext = ({children}) => {
    const [theam,setTheam] = useState("");
    const handleChange = ()=>{
        setTheam("tamil")
    }

  return (
    <>
      <TheamContext.Provider value={{theam,handleChange}}>
        {children}
      </TheamContext.Provider>
    </>
  );
};

export default ProviderContext;