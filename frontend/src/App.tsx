import { Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Event from "./components/Event";
import PrivateRoute from "./Layout/PrivateRoute";
import Layout from "./Layout/Layout";
import { ToastContainer } from "react-toastify";
import BarChart from "./components/BarChart";
import ChartPage from "./pages/ChartPage";

function App() {
  return (
    <>
      <Routes>
        <Route>
          {/* Public routes */}
          <Route path="/" element={<Register />} />
          <Route path="/login" element={<Login />} />
          {/* private routes */}
          <Route path="/ele" element={<PrivateRoute />}/>
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/event/:eid" element={<Event />} />
              <Route path="/barchart" element={<ChartPage />} />
            </Route>
          {/* </Route> */}
        </Route>
      </Routes>
      <ToastContainer
        position="bottom-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />
    </>
  );
}

export default App;
