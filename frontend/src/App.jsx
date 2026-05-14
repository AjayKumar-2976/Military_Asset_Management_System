import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import { ToastContainer } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoutes";
import Dashboard from "./components/Dashboard";
import Purchases from "./components/Purchases";
import Transfers from "./components/Transfers";
import Assignments from "./components/Assignments";
import Login from "./components/Login";

function App() {

  return (

    <BrowserRouter>

      <div className="min-h-screen bg-[#0a192f] text-white">

        {/* Navbar */}

        <nav className="bg-[#111827] shadow-lg border-b border-green-700 px-4 md:px-10 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

          <h1 className="text-2xl font-bold text-green-500">
            MILITARY AMS
          </h1>

          <div className="flex flex-wrap justify-center gap-4 md:gap-8 text-sm md:text-lg items-center">

            <NavLink to="/">
              Dashboard
            </NavLink>

            <NavLink to="/purchases">
              Purchases
            </NavLink>

            <NavLink to="/transfers">
              Transfers
            </NavLink>

            <NavLink to="/assignments">
              Assignments
            </NavLink>

            {

              !localStorage.getItem("token") ? (

                <NavLink to="/login">
                  Login
                </NavLink>

              ) : (

                <>

                  <p className="text-green-400 font-bold">

                    {localStorage.getItem("role")}

                  </p>

                  <button
                    onClick={() => {

                      localStorage.removeItem("token");

                      localStorage.removeItem("role");

                      window.location.href = "/login";

                    }}

                    className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg"
                  >

                    Logout

                  </button>

                </>

              )
            }

          </div>

        </nav>

        {/* Routes */}

        <div className="p-4 md:p-10">

          <Routes>

  <Route path="/login" element={<Login />} />

  <Route
    path="/"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />

  <Route
    path="/purchases"
    element={
      <ProtectedRoute>
        <Purchases />
      </ProtectedRoute>
    }
  />

  <Route
    path="/transfers"
    element={
      <ProtectedRoute>
        <Transfers />
      </ProtectedRoute>
    }
  />

  <Route
    path="/assignments"
    element={
      <ProtectedRoute>
        <Assignments />
      </ProtectedRoute>
    }
  />

</Routes>

        </div>

        <ToastContainer
          position="top-right"
          autoClose={3000}
        />

      </div>

    </BrowserRouter>
  );
}

export default App;