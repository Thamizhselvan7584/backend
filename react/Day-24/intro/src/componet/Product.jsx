
import { useContext, useState } from "react";
import useproduct from "../hook/useproduct";
import CartContext from "../context/CartContext";


const Product = () => {
    const { data } = useproduct("https://dummyjson.com/products");
    const { handleclike } = useContext(CartContext)
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [sort, setSort] = useState("")
    let copy = [...data]
    copy = copy.filter((e) => e.title.toLowerCase().includes(search.toLocaleLowerCase()))
    let duplicatremove = [...new Set(data.map((e) => (e.category)))]
    if (category !== "") {
        copy = copy.filter((e) => e.category === category);
    }
    if(sort == "high"){
        copy = copy.sort((a,b)=>b.price - a.price)
    }
     if(sort == "low"){
        copy = copy.sort((a,b)=>a.price - b.price)
    }

    return (
        <>
            <div>
                <div className="p-5">

                    <div className="flex justify-between mb-5">

                        <select onChange={(e) => setCategory(e.target.value)} className="rounded-2xl bg-blue-200">
                            <option value="">Category...</option>
                            {duplicatremove.map((e) => (
                                <option key={e} value={e}>{e}</option>
                            ))}
                        </select>

                        <select value={sort} onChange={(e) => setSort(e.target.value) } className="rounded-2xl bg-blue-200">
                            <option>Price Sort...</option>
                            <option value="high">High to Low</option>
                            <option value="low">Low to High</option>
                        </select>
                        <input type="text" onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="border rounded-2xl p-1 mr-50" />
                    </div>
                </div>
                {copy.length === 0 ? (<h1 className="text-center text-2xl">product  is not found</h1>) : (<div className="grid grid-cols-3 gap-5">

                    {copy.map((e) => (

                        <div key={e.id} className="border p-4">

                            <img src={e.thumbnail} alt={e.title} className="w-30" />

                            <h1>{e.title}</h1>
                            <h1>{e.category}</h1>
                            <h1>{e.price}</h1>

                            <button onClick={() => handleclike(e)} className="rounded-2xl bg-amber-200 p-2">
                                Add To Cart
                            </button>

                        </div>

                    ))}

                </div>)}





            </div>
        </>
    );
};

export default Product;
