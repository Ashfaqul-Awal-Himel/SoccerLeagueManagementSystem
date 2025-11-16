import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import Players from "./pages/Players";
import Clubs from "./pages/Clubs";
import Matches from "./pages/Matches";
import Transfers from "./pages/Transfers";
import banner from "./assets/banner.jpg";
import Login from "./pages/Login";
import Register from "./pages/Register";

export default function App() {
  return (
    <BrowserRouter>

      <div className="relative min-h-screen bg-gradient-to-br from-gray-900 to-black">

        {/* BANNER BEHIND NAVBAR */}
        <div className="absolute top-0 left-0 w-full h-40 overflow-hidden opacity-60">
          <img
            src={banner}
            alt="SLMS Banner"
            className="w-full h-full object-cover scale-105 blur-sm"
          />
        </div>

        {/* NAVBAR (lays on top of banner) */}
        <nav className="relative z-10 flex gap-4 pt-6 pb-4 justify-center">
          <Link to="/" className="glass-btn">Home</Link>
          <Link to="/dashboard" className="glass-btn">Dashboard</Link>
          <Link to="/players" className="glass-btn">Players</Link>
          <Link to="/clubs" className="glass-btn">Clubs</Link>
          <Link to="/matches" className="glass-btn">Matches</Link>
          <Link to="/transfers" className="glass-btn">Transfers</Link>
        </nav>

        {/* PAGE CONTENT */}
        <div className="relative z-10 p-6 mt-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/players" element={<Players />} />
            <Route path="/clubs" element={<Clubs />} />
            <Route path="/matches" element={<Matches />} />
            <Route path="/transfers" element={<Transfers />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
