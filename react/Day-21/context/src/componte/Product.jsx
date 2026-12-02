import { useState } from "react";


const Product = () => {
const [data,setData] = useState({username:"",tittle:"",detail:""})
const handlechange =()=>{
setData((p)=>({...p,[e.target.name]:e.target.value}))
}
const handleSumbit =(e)=>{
e.privrntDefulte()
}

  return (
    <>
     <div>
        <form onChange={handleSumbit}>
            <input type="text" placeholder="Enter Product Name..." name="username"  onChange={handlechange} value={} />
            <input type="text" placeholder="Enter Tittle..." name="tittle" onChange={handlechange} value={} />
            <input type="text" placeholder="Enter Detail..." name="detail" onChange={handlechange} value={} />
        </form>
     </div>
    </>
  );
};

export default Product;