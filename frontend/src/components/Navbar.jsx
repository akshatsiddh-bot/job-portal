import React, { useState, useRef, useEffect } from "react";
import { RxAvatar } from "react-icons/rx";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import { USER_API_END_POINT } from "../utils/constant";
import { setUser } from "../redux/authSlice";

const Navbar = () => {
  // for the dropdown of the avatar
  const [open, setOpen] = useState(false);
  const ref = useRef();

  // if not login then show two buttons
  const { user } = useSelector((store) => store.auth);

  // close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (!ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };

  return (
    <div className="bg-white border-b-1 border-gray-500">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
        <div className="">
          <h1 className="text-2xl font-bold">
            Job<span className="text-[#F83002]">Portal</span>
          </h1>
        </div>
        <div className="relative " ref={ref}>
          <ul className="flex justify-around items-center gap-5 font-medium">
            <li>
              <Link to="/" className="!no-underline text-black">
                Home
              </Link>
            </li>
            <li>
              <Link to="/jobs" className="!no-underline text-black">
                Jobs
              </Link>
            </li>
            <li>
              <Link to="/browse" className="!no-underline text-black">
                Browse
              </Link>
            </li>

            {!user ? (
              <div className="">
                <Link to="/login">
                  <button type="button" class="btn btn-secondary">
                    Login
                  </button>
                </Link>

                <Link to="/signup">
                  <button type="button" class="btn btn-primary">
                    Signup
                  </button>
                </Link>
              </div>
            ) : (
              <li className="">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Node.js_logo.svg/1280px-Node.js_logo.svg.png"
                  alt="profile"
                  onClick={() => {
                    setOpen(!open);
                  }}
                  className=" h-10 rounded-full object-cover cursor-pointer"
                />
                {/*Dropdown*/}
                {open && (
                  <div
                    className="
              absolute right-0 top-14
              w-48
              bg-white
              border
              rounded-xl
              shadow-xl
              p-2
              z-50
              animate-fadeIn
            "
                  >
                    <div className="px-3 py-2 font-semibold border-b">
                      Akshat Siddh
                    </div>

                    <button className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded-md">
                      <Link to="/profile">View Profile</Link>
                    </button>

                    <button
                      onClick={logoutHandler}
                      className="w-full text-left px-3 py-2 hover:bg-red-50 text-red-600 rounded-md"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
