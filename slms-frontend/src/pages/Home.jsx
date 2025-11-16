import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="text-center text-white mt-10">

      <h1 className="text-4xl font-bold mb-4 drop-shadow-lg">
        Welcome to Soccer League Management System!
      </h1>

      <p className="text-lg mb-2 opacity-80">
        Keep track of major European leagues, teams, players, and more.
      </p>

      <div className="w-40 mx-auto my-4 border-b border-gray-500 opacity-60" />

      <p className="text-md opacity-90 mb-6">
        Login to get started or register if you don't have an account.
      </p>

      {/* BUTTONS */}
      <div className="flex justify-center gap-10 mt-6">
        <Link
          to="/login"
          className="glass-btn px-8 py-3 text-lg rounded-xl"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="glass-btn px-8 py-3 text-lg rounded-xl"
        >
          Register
        </Link>
      </div>

    </div>
  );
}
