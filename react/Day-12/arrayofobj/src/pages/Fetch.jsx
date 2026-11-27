import { useState } from "react";

const Fetch = () => {
   // const [data,setData] = useState([])
    const fetschData = async()=>{
        try{
            const fetch = await fetch("https://dummyjson.com/products")
            const parseData = await fetch.json()
            console.log(parseData);
            
            
        }catch (error){
            console.log(error.massage);
            

        }
    }
    fetschData()
  return (
    <>
      <div>

      </div>
    </>
  );
};

export default Fetch;