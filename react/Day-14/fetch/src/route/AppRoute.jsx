import { Route, Routes } from "react-router-dom";
import NavBar from "../componte/NavBar";
import Fetch from "../pages/Fetch";
import Stor from "../pages/Stor"
import SearchProducts from "../pages/SearchProducts";
import Price_Filter from "../pages/Price_Filter"
import Category from "../pages/Category";

const AppRoute = () => {
  return (
    <>
      <div>
        <NavBar/>
      <Routes>
        <Route path="/" element={<Fetch/>}/>
        <Route path="/stor" element={<Stor />}/>
        <Route path="/search" element={<SearchProducts/>}/>
        <Route path="/price" element={<Price_Filter />}/>
        <Route path="/Category" element={<Category />}/>
      </Routes>
      </div>
    </>
  );
};

export default AppRoute;