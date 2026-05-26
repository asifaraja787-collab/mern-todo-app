import { useContext } from "react";

import { useNavigate } from "react-router-dom";

// import AuthContext from "../context/AuthContext";

import { AuthContext } from "../context/AuthContext";
function Navbar() {

  const navigate = useNavigate();

  const { user, setUser } = useContext(AuthContext);

  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    setUser(null);

    navigate("/");
  };

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex items-center justify-between">

      <h1 className="text-2xl font-bold text-blue-600">
        Todo App
      </h1>

      <div className="flex items-center gap-5">

        <p className="text-slate-700 font-medium">
          {user?.name}
        </p>

        <button
          onClick={logout}
          className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-2xl"
        >
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;