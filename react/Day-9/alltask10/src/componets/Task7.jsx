import { useState } from "react";

const Task7 = () => {

  const [mobiles, setMobiles] = useState([
    { id: 1, brand: "Samsung", price: 30000 },
    { id: 2, brand: "Apple", price: 60000 },
    { id: 3, brand: "Vivo", price: 20000 }
  ]);

  // Add Mobile
  const handleAdd = () => {
    setMobiles([
      ...mobiles,
      { id: 4, brand: "OnePlus", price: 40000 }
    ]);
  };

  // Update Mobile
  const handleUpdate = () => {
    setMobiles(
      mobiles.map((item) =>
        item.id === 2
          ? { ...item, price: 70000 }
          : item
      )
    );
  };

  // Delete Mobile
  const handleDelete = () => {
    setMobiles(
      mobiles.filter((item) => item.id !== 3)
    );
  };

  return (
    <>
      <h2>Mobile Details</h2>

      {mobiles.map((item) => (
        <div key={item.id}>
          <h3>ID: {item.id}</h3>
          <h3>Brand: {item.brand}</h3>
          <h3>Price: {item.price}</h3>
          <hr />
        </div>
      ))}

      <button onClick={handleAdd}>Add Mobile</button>

      <button onClick={handleUpdate}>Update Mobile 2</button>

      <button onClick={handleDelete}>Delete Mobile 3</button>
    </>
  );
};

export default Task7;