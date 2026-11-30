import { useContext } from "react";
import TheamContext from "../context/TheamContext";

const Home = () => {
  const {theam} = useContext(TheamContext)
  return (
    <>
      <div className={theam ? "bg-amber-500 p-3" : "bg-blue-100 p-3"}>
        <h1>{theam} home  </h1>
      </div>
    </>
  );
};

export default Home;