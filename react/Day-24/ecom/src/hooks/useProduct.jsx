import { useEffect, useState } from "react";

const useProduct = () => {
    const [data, setData] = useState([]);
    const [cart,setCart] = useState([])

    const fetchData = async () => {
        try {
            const res = await fetch("https://dummyjson.com/products");
            const result = await res.json();

            setData(result.products);
        } catch (error) {
            console.log(error);
        }
    };
 const addToCart = (product) => {
        setCart((p) => [...p, product]);
        
    };
    const handleChange =(e)=>{
e.priventdefult()

    }

    useEffect(() => {
        fetchData();
    }, []);

    return { data ,handleChange,addToCart,cart};
};

export default useProduct;