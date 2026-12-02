import { useEffect, useState } from "react";
import useFetchdata from "../hook/useFetchdata";


const FetchData = () => {

    const [showDatas,setShowDatas] = useState([])

    const { saveData } = useFetchdata("https://dummyjson.com/products")
    
    // console.log( saveData);
    

    useEffect(() => {
        setShowDatas(saveData.products)
    },[])
    
    
 

  return (
    <>
          {/* <div>
              {showDatas.map((e) => (
                  <div key={e.id}>
                      <h2>{e.title}</h2>
                      <p>{ e.price}</p>
                  </div>
              ))}
      </div> */}
    </>
  );
};

export default FetchData;