import { Route, Routes } from "react-router-dom"
import NavBar from "../componet/NavBar"
import ArrObj from "../pages/ArrObj"
import Fetch from "../pages/Fetch"


const AppRoutes = () => {
  return (
   <>
   <NavBar/>
   <Routes>
    <Route  path="/" element={<ArrObj/>}/>
    <Route  path="/fetch" element={<Fetch/>}/>
   </Routes>
   </>
  )
}

export default AppRoutes
