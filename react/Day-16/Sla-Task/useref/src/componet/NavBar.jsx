import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <div className="bg-blue-400 flex justify-around items-center">
        <Link to="/">Student Form</Link>
        <Link to="scroll">ScrollContent</Link>
        <Link to="timer">Timer</Link>
      </div>
    </>
  );
};

export default NavBar;