
import { NavLink } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <nav className="bg-blue-600 p-4 flex gap-4 flex-wrap">

        {Array.from({ length: 10 }, (_, i) => (
          <NavLink
            key={i}
            to={`/task${i + 1}`}
            className={({ isActive }) =>
              isActive
                ? "bg-white text-blue-600 p-2 rounded"
                : "text-white p-2"
            }
          >
            Task {i + 1}
          </NavLink>
        ))}

      </nav>
    </>
  );
};

export default NavBar;
