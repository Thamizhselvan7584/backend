import { useState } from "react";

const Task1 = () => {

  const [languages, setLanguages] = useState([
    "JavaScript",
    "Python",
    "Java",
    "React",
    "C++"
  ]);

  return (
    <>
      <h2>Programming Languages</h2>

      {languages.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}
    </>
  );
};

export default Task1;