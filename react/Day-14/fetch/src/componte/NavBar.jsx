import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <div className="bg-blue-400 flex justify-around items-center gap-10">
        <Link to="/">Fetch</Link>
        <Link to="/stor">Stor</Link>
        <Link to="/search">Search-Products</Link>
        <Link to="/Category">Category</Link>
        <Link to="/price">Price_Filter</Link>
      </div>
    </>
  );    
};

export default NavBar;