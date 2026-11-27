import { useContext } from "react";
import TheamContext from "../context/TheamContext";
import Home from "./Home";

const NavBar = () => {
  const { theam, handleChange } = useContext(TheamContext);
  console.log(theam);

  return (
    <>
      <div className={theam ? "bg-blue-500 p-3" : "bg-amber-100 p-3"}>
        <h1>{theam}</h1>
        <button onClick={handleChange}>{theam ? "light" : "Dark"}</button>
      </div>

      <Home/>
    </>
  );
};

export default NavBar;
