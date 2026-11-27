import { Route, Routes } from "react-router-dom";
import NavBar from "../componet/NavBar";
import StudentForm from "../pages/StudentForm";
import ScrollContent from "../pages/ScrollContent";
import Timer from "../pages/Timer";

const AppRoutes = () => {
  return (
    <>
      <NavBar/>
      <Routes>
        <Route path="/" element={<StudentForm/>}/>
        <Route path="scroll" element={<ScrollContent/>}/>
        <Route path="timer" element={<Timer/>}/>
      </Routes>
    </>
  );
};

export default AppRoutes;