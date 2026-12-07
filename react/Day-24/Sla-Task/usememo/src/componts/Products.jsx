import { useEffect, useMemo, useState } from "react";

const Products = () => {
    const [data, setData] = useState([])
    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [sort, setSort] = useState("")
    const fetchData = async () => {
        try {
            const res = await (await fetch("https://dummyjson.com/products")).json()
            const key = Object.keys(res).find((e) => Array.isArray(res[e]))
            setData(res[key])

        } catch (error) {
            console.log(error);

        }
    }
    const filterdata = useMemo(() => {
        let copy = [...data]
        copy = copy.filter((e) => e.title.toLowerCase().includes(search.toLocaleLowerCase()))
        let duplicatremove = [...new Set(data.map((e) => (e.category)))]
        if (category !== "") {
            copy = copy.filter((e) => e.category === category);
        }
        if (sort == "high") {
            copy = copy.sort((a, b) => b.price - a.price)
        }
        if (sort == "low") {
            copy = copy.sort((a, b) => a.price - b.price)
        }

        return copy && duplicatremove
    }, [search, sort, category])

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <>
            <div>
                <div>
                    <select onChange={(e) => setCategory(e.target.value)} className="rounded-2xl bg-blue-200">
                        <option value="">Category...</option>
                        {duplicatremove.map((e) => (
                            <option key={e} value={e}>{e}</option>
                        ))}
                    </select>

                    <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-2xl bg-blue-200">
                        <option>Price Sort...</option>
                        <option value="high">High to Low</option>
                        <option value="low">Low to High</option>
                    </select>
                    <input type="text" onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="border rounded-2xl p-1 mr-50" />

                </div>
                <div>
                    {copy.map((e) => (
                        <div key={e.id}>
                            <h1>{e.title}</h1>
                            <h1>{e.category}</h1>
                            <h1>{e.price}</h1>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Products;