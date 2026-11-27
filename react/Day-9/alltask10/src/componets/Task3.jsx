import { useState } from "react";

const Task3 = () => {

  const [fruits, setFruits] = useState([
    "Apple",
    "Banana",
    "Orange",
    "Grapes"
  ]);

  const handleUpdate = () => {
    setFruits(
      fruits.map((item) =>
        item === "Apple" ? "Mango" : item
      )
    );
  };

  return (
    <>
      <h2>Fruits</h2>

      {fruits.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}

      <button onClick={handleUpdate}>Update Fruit</button>
    </>
  );
};

export default Task3;