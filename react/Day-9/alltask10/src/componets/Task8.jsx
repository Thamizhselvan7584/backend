import { useState } from "react";

const Task8 = () => {

  const [isActive, setIsActive] = useState(false);

  const handleToggle = () => {
    setIsActive(!isActive);
  };

  return (
    <>
      <h2>Status</h2>

      <h3>{isActive ? "Active" : "Inactive"}</h3>

      <button onClick={handleToggle}>Toggle Status</button>
    </>
  );
};

export default Task8;