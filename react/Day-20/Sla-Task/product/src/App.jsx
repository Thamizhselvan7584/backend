import { useState, useEffect, useRef } from "react";

const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");

  const searchRef = useRef(null);


  const fetchProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();

      setProducts(data.products);
    } catch (error) {
      console.log("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    searchRef.current.focus();
  }, []);


  const categories = ["all", ...new Set(products.map((item) => item.category))];

  let filteredProducts = products.filter((item) => {

    const matchSearch = item.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || item.category === category;

    return matchSearch && matchCategory;
  });


  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }


  const handleReset = () => {
    setSearch("");
    setCategory("all");
    setSort("");

    searchRef.current.focus();
  };

  return (
    <div className="p-5">

      <h1 className="text-3xl font-bold text-center mb-5">
        Product Search and Filter
      </h1>

      <input type="text" placeholder="Search product..." ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} className="border p-2 rounded w-full mb-4" />

      <div className="flex gap-3 mb-5 flex-wrap">

        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded">
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "all" ? "All Categories" : cat}
            </option>
          ))}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)} className="border p-2 rounded">
          <option value="">Sort By Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

        <button onClick={handleReset} className="bg-red-500 text-white px-4 py-2 rounded">
          Reset
        </button>

      </div>


      {loading ? (

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {Array.from({ length: 9 }).map((_, index) => (
            <div
              key={index}
              className="border p-4 rounded shadow animate-pulse"
            >
              <div className="bg-gray-300 h-40 rounded mb-3"></div>
              <div className="bg-gray-300 h-5 w-3/4 mb-3"></div>
              <div className="bg-gray-300 h-4 w-1/2 mb-3"></div>
              <div className="bg-gray-300 h-5 w-1/3"></div>
            </div>
          ))}

        </div>

      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

          {filteredProducts.length > 0 ? (

            filteredProducts.map((item) => (

              <div
                key={item.id}
                className="border p-4 rounded shadow hover:shadow-lg"
              >

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-40 object-contain"
                />

                <h2 className="font-bold text-lg mt-3">
                  {item.title}
                </h2>

                <p className="text-gray-500">
                  Category: {item.category}
                </p>

                <p className="text-green-600 font-bold mt-2">
                  Price: ${item.price}
                </p>

              </div>

            ))

          ) : (

            <p className="text-red-500 font-bold">
              No Products Found!
            </p>

          )}

        </div>

      )}

      <p className="font-bold mt-5">
        Total Products: {filteredProducts.length}
      </p>

    </div>
  );
};

export default App;