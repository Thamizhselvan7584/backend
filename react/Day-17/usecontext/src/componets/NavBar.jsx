import { useContext } from "react";
import TheamContext from "../context/TheamContext";

const NavBar = () => {
  const {theam,handleChange} = useContext(TheamContext);
console.log(theam);

  return (
    <>
      <div className="bg-amber-500 p-3 ">
        <h1>{theam}</h1>
      </div>
      <button onClick={handleChange}>change</button>
    </>
  );
};

export default NavBar;
