import { useState } from "react";

const Task2 = () => {

  const [colors, setColors] = useState([
    "Red",
    "Green",
    "Blue"
  ]);

  const handleAdd = () => {
    setColors([...colors, "Yellow"]);
  };

  return (
    <>
      <h2>Colors</h2>

      {colors.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}

      <button onClick={handleAdd}>Add Color</button>
    </>
  );
};

export default Task2;