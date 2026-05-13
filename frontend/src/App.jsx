import "./index.css";
import Navbar from "./components/Navbar";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Jobs from "./components/Jobs";
import Browse from "./components/Browse";
import Profile from "./components/Profile";
import JobDescription from "./components/JobDescription";

function App() {
  return (
    <>
      <ToastContainer position="top-right" autoClose={3000} />
      <Navbar></Navbar>

      <Routes>
        <Route path="/" element={<Home />}></Route>

        <Route path="/login" element={<Login />}></Route>

        <Route path="/signup" element={<Signup />}></Route>

        <Route path="/jobs" element={<Jobs />}></Route>

        <Route path="/description/:id" element={<JobDescription />}></Route>

        <Route path="/browse" element={<Browse />}></Route>

        <Route path="/profile" element={<Profile />}></Route>
      </Routes>

      {/* <Footer></Footer> */}
    </>
  );
}

export default App;
