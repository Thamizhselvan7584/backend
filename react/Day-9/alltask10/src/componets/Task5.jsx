import { useState } from "react";

const Task5 = () => {

  const [student, setStudent] = useState({
    name: "Arun",
    age: 22,
    city: "Chennai"
  });

  const handleAdd = () => {
    setStudent({
      ...student,
      country: "India"
    });
  };

  return (
    <>
      <h2>Student Details</h2>

      <h3>Name: {student.name}</h3>
      <h3>Age: {student.age}</h3>
      <h3>City: {student.city}</h3>
      <h3>Country: {student.country}</h3>

      <button onClick={handleAdd}>Add Country</button>
    </>
  );
};

export default Task5;