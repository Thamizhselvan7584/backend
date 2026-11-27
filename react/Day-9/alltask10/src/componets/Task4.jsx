import { useState } from "react";

const Task4 = () => {

  const [cities, setCities] = useState([
    "Chennai",
    "Bangalore",
    "Mumbai",
    "Delhi",
    "Hyderabad"
  ]);

  const handleDelete = () => {
    setCities(
      cities.filter((item) => item !== "Chennai")
    );
  };

  return (
    <>
      <h2>Cities</h2>

      {cities.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}

      <button onClick={handleDelete}>Delete Chennai</button>
    </>
  );
};

export default Task4;