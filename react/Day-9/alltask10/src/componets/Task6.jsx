import { useState } from "react";

const Task6 = () => {

  const [product, setProduct] = useState({
    brand: "Samsung",
    model: "S24",
    price: 50000,
    color: "Black"
  });

  const handleUpdate = () => {
    setProduct({
      ...product,
      price: 60000
    });
  };

  const handleDelete = () => {
    const { color, ...newProduct } = product;

    setProduct(newProduct);
  };

  return (
    <>
      <h2>Product Details</h2>

      <h3>Brand: {product.brand}</h3>
      <h3>Model: {product.model}</h3>
      <h3>Price: {product.price}</h3>
      <h3>Color: {product.color}</h3>

      <button onClick={handleUpdate}>Update Price</button>

      <button onClick={handleDelete}>Delete Color</button>
    </>
  );
};

export default Task6;