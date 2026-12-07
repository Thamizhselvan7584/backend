import useProduct from "../hooks/useProduct";



const Product = () => {

    const { data,handleChange ,addToCart} = useProduct();

    return (


        <>
        <div>
            <button onChange={(e)=>handleChange(item)}>Go to cart</button>
        </div>
        <div className="grid grid-cols-3 gap-5 p-5">

            {data.map((item) => (
                <div key={item.id} className="border p-4 rounded">

                    <img
                        src={item.thumbnail}
                        className="w-full h-40 object-contain"
                    />

                    <h1 className="font-bold">{item.title}</h1>

                    <p>${item.price}</p>

                    <button
                        onClick={() => addToCart(item)}
                        className="bg-blue-500 text-white p-2 rounded mt-3"
                    >
                        Go to Cart
                    </button>

                </div>
            ))}

        </div>
        </>
    );
};

export default Product;