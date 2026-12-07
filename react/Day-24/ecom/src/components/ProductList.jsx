import useProduct from "../hooks/useProduct";


const ProductList = () => {

const {cart} =useProduct()
    return (
        <div className="p-5">

            <h1 className="text-2xl font-bold mb-5">
                My Cart ({cart.length})
            </h1>

            {cart.map((item, index) => (
                <div key={`${item.id}-${index}`} className="border p-4 mb-3">

                    <img
                        src={item.thumbnail}
                        className="w-24 h-24 object-contain"
                    />

                    <h2>{item.title}</h2>

                    <p>${item.price}</p>

                </div>
            ))}

        </div>
    );
};

export default ProductList;