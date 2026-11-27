import { useState } from "react";
import TheamContext from "../context/TheamContext";

const ProviderContext = ({children}) => {
    const [theam,setTheam] = useState(true);
    const handleChange = ()=>{
        setTheam(!theam)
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