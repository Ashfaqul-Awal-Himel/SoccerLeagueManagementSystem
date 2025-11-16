// import { Link } from "react-router-dom";

// export default function Navbar() {
//   return (
//     <nav className="glass-panel flex justify-between items-center p-4 m-4">
//       <h1 className="text-xl font-bold text-white drop-shadow">SLMS</h1>
//       <div className="flex gap-4 text-white">
//         <Link to="/">Dashboard</Link>
//         <Link to="/players">Players</Link>
//         <Link to="/clubs">Clubs</Link>
//         <Link to="/transfers">Transfers</Link>
//         <Link to="/matches">Matches</Link>
//       </div>
//     </nav>
//   );
// }

import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="
      fixed top-4 left-1/2 -translate-x-1/2 
      glass-panel 
      flex gap-6 px-8 py-3 
      items-center 
      z-50 shadow-lg
    ">
      <h1 className="text-xl font-bold text-white">SLMS</h1>

      <div className="flex gap-6 text-white font-medium">

        <NavLink 
          to="/" 
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : ""
          }
        >
          Dashboard
        </NavLink>

        <NavLink 
          to="/players"
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : ""
          }
        >
          Players
        </NavLink>

        <NavLink 
          to="/clubs"
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : ""
          }
        >
          Clubs
        </NavLink>

        <NavLink 
          to="/matches"
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : ""
          }
        >
          Matches
        </NavLink>

        <NavLink 
          to="/transfers"
          className={({ isActive }) =>
            isActive ? "underline underline-offset-4" : ""
          }
        >
          Transfers
        </NavLink>

      </div>
    </nav>
  );
}
