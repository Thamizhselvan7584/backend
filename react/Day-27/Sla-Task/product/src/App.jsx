import { useEffect, useState } from "react";

const App = () => {
  const [product,setProduct] = useState([])
  const [search,setSearch] = useState("")
  const fetchData = async ()=>{
    try {
      const res = await(await fetch("https://dummyjson.com/products")).json()
      const key = Object.keys(res).find((e) => Array.isArray(res[e]))
      setProduct(res[key]);
      
    } catch (error) {
      console.log("Error",error);
    }
  }
  let copy = [...product]
   const searching = copy.filter((e)=> e.title.toLowerCase().includes(search.toLowerCase()))
  useEffect(()=>{
    fetchData()
  },[])
  return (
    <>
      <div>
        <div>
          <input type="text" placeholder="Search..."  onChange={(e)=>setSearch(e.target.value)} />
        </div>
        {searching.map((e)=>(
          <div key={e.id}>
            <h2>{e.title}</h2>
            <p>{e.price}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;