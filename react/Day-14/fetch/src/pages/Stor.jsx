import { useEffect, useState } from "react";
import Fetch from "../pages/Fetch";
import Skeleton from "../componte/Skeleton";

const Stor = () => {
  const [showdata, setShowdata] = useState([])
  const [loading, setLoading] = useState(true)
  const [stor,setStor] = useState([])
  const fetchData = async () => {
    try {
      const res = await (await fetch("https://dummyjson.com/products?limit=30")).json()
      setShowdata(res.products)
      setTimeout(() => {
        setLoading(false)

      }, 1000)
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    fetchData()
  }, [])
let copy = [...showdata]
  const handleStor = (e)=>{
  setStor(e.target.value)
  }
  if(stor=="low"){
    copy = copy.sort((a,b)=>a.price - b.price)
  }
    if(stor=="high"){
    copy = copy.sort((a,b)=>b.price - a.price)
  }
  return (
    <>
    <div>
      <select onChange={handleStor}>
        <option value="">select one </option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>
    </div>
      <div className="flex gap-20 p-10 justify-center items-center flex-col">
        {loading ? <Skeleton /> : copy.length === 0 ? <p>No Datas Found</p> : copy.map((e, i) => (<div key={i} className="w-72  rounded-lg  border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800">
          {/* Product Image Placeholder */}
          <div className="mb-4 h-44 w-full rounded-md ">
            <img src={e.images} alt={e.image} />
          </div>

          {/* Category / Badge Placeholder */}
          <div className="mb-2 h-20 w-1/4 rounded">
            <h1>{e.title}</h1>
          </div>


          {/* Price & Button Placeholder */}
          <div className="flex items-center justify-between pt-2">
            <div className="h-6 w-16 rounded">
              <p>{e.price}</p>
            </div>
          </div>
        </div>))}
      </div>
    </>
  );
};

export default Stor;