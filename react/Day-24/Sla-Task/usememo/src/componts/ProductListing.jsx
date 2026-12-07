
import { useMemo, useState } from "react";
const ProductListing = () => {
     // 1. Product Array
  const products = [
    { id: 1, name: "Laptop", category: "Electronics", price: 50000 },
    { id: 2, name: "Mobile", category: "Electronics", price: 20000 },
    { id: 3, name: "Shirt", category: "Clothing", price: 1000 },
    { id: 4, name: "Shoes", category: "Footwear", price: 2500 },
    { id: 5, name: "Watch", category: "Accessories", price: 3000 },
    { id: 6, name: "Headphone", category: "Electronics", price: 1500 },
    { id: 7, name: "Jeans", category: "Clothing", price: 1800 },
    { id: 8, name: "Bag", category: "Accessories", price: 1200 },
    { id: 9, name: "Keyboard", category: "Electronics", price: 2000 },
    { id: 10, name: "Sandal", category: "Footwear", price: 800 }
  ];

  // 2. State
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [dark, setDark] = useState(false);

  // 3. Search + Filter + Sort
  
  const filteredProducts = useMemo(() => {

    console.log("Search / Filter / Sort calculation");

    let result = products.filter((item) => {

      const searchMatch = item.name.toLowerCase().includes(search.toLowerCase());

      const categoryMatch = category === "All" || item.category === category;

      return searchMatch && categoryMatch;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;

  }, [search, category, sort]);

  // 4. Calculate Total Price
  const totalPrice = useMemo(() => {

    console.log("Total price calculation");

    return filteredProducts.reduce(
      (total, item) => total + item.price, 0
    );

  }, [filteredProducts]);

  return (
    <>
 
    <div className={`${dark ? "bg-gray-900 text-white" : "bg-gray-100 text-black"} min-h-screen p-8`}>

      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">

          <h1 className="text-3xl font-bold">
            Product Management
          </h1>

          <button
            onClick={() => setDark(!dark)}
            className="bg-blue-600 text-white px-5 py-2 rounded-lg"
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>

        </div>

        {/* Search and Filter */}
        <div className="flex flex-wrap gap-4 mb-6">

          <input
            type="text"
            placeholder="Search product..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="p-3 border rounded-lg text-black"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-3 border rounded-lg text-black"
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="p-3 border rounded-lg text-black"
          >
            <option value="">Default Sort</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* Total */}
        <div className="bg-blue-600 text-white p-5 rounded-xl mb-6">
          <h2 className="text-xl font-bold">
            Total Products: {filteredProducts.length}
          </h2>

          <h2 className="text-xl font-bold">
            Total Price: ₹{totalPrice.toLocaleString("en-IN")}
          </h2>
        </div>

        {/* Product List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {filteredProducts.map((item) => (

            <div
              key={item.id}
              className={`${dark ? "bg-gray-800" : "bg-white"} p-5 rounded-xl shadow`}
            >

              <h2 className="text-xl font-bold">
                {item.name}
              </h2>

              <p className="text-gray-400">
                Category: {item.category}
              </p>

              <p className="text-lg font-semibold mt-2">
                Price: ₹{item.price.toLocaleString("en-IN")}
              </p>

            </div>

          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p className="text-center mt-8 text-xl">
            No Products Found
          </p>
        )}

      </div>

    </div>

    </>
  );
};

export default ProductListing;