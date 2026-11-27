import { useState } from "react";

const Task10 = () => {

  const [number, setNumber] = useState(10);

  const handleIncrement = () => {
    setNumber(number + 5);
  };

  const handleDecrement = () => {
    setNumber(number - 2);
  };

  const handleMultiply = () => {
    setNumber(number * 3);
  };

  const handleReset = () => {
    setNumber(10);
  };

  return (
    <>
      <h2>Number Operations</h2>

      <h3>Number: {number}</h3>

      <h3>{number % 2 === 0 ? "Even Number" : "Odd Number"}</h3>

      <button onClick={handleIncrement}>Increment +5</button>

      <button onClick={handleDecrement}>Decrement -2</button>

      <button onClick={handleMultiply}>Multiply *3</button>

      <button onClick={handleReset}>Reset</button>
    </>
  );
};

export default Task10;