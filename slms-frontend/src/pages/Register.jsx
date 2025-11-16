import { Link } from "react-router-dom";

export default function Register() {
  return (
    <div className="flex justify-center items-center min-h-screen text-white">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-xl w-full max-w-md border border-white/20">
        <h2 className="text-3xl font-bold mb-6 text-center">Register</h2>

        <form className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Full Name"
            className="p-3 bg-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none"
          />
          <input
            type="email"
            placeholder="Email"
            className="p-3 bg-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="p-3 bg-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none"
          />
          <input
            type="password"
            placeholder="Confirm Password"
            className="p-3 bg-white/20 rounded-lg text-white placeholder-gray-300 focus:outline-none"
          />

          <button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700 transition p-3 rounded-lg text-white font-semibold"
          >
            Register
          </button>
        </form>

        <p className="text-center mt-4 text-gray-300">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
