import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setUser } from "../redux/authSlice";
import { toast } from "react-toastify";
import { USER_API_END_POINT } from "../utils/constant";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.map((skill) => skill) || "",
    file: user?.profile?.resume || "",
  });

  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);

    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);

      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Update failed");
    } finally {
      setLoading(false);
    }

    setOpen(false);
  };

  return (
    <div>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={() => setOpen(false)}
        >
          {/* Modal */}
          <div
            className="bg-white rounded-xl w-full max-w-md p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-semibold mb-4">Update Profile</h2>

            <form onSubmit={submitHandler}>
              <div className="grid gap-4 py-4">
                {/* Name */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Name</label>
                  <input
                    name="fullname"
                    type="text"
                    value={input.fullname}
                    onChange={changeEventHandler}
                    className="col-span-3 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Email */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={input.email}
                    onChange={changeEventHandler}
                    className="col-span-3 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Number */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Number</label>
                  <input
                    name="phoneNumber"
                    value={input.phoneNumber}
                    onChange={changeEventHandler}
                    className="col-span-3 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Bio */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Bio</label>
                  <input
                    name="bio"
                    value={input.bio}
                    onChange={changeEventHandler}
                    className="col-span-3 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Skills */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Skills</label>
                  <input
                    name="skills"
                    value={input.skills}
                    onChange={changeEventHandler}
                    className="col-span-3 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-600"
                  />
                </div>

                {/* Resume */}
                <div className="grid grid-cols-4 items-center gap-4">
                  <label className="text-right font-medium">Resume</label>
                  <input
                    name="file"
                    type="file"
                    accept="application/pdf"
                    onChange={fileChangeHandler}
                    className="col-span-3"
                  />
                </div>
              </div>

              {/* Footer */}
              {loading ? (
                <button
                  type="button"
                  disabled
                  className="w-full my-4 bg-gray-500 text-white py-2 rounded-lg flex items-center justify-center"
                >
                  Please wait
                </button>
              ) : (
                <button
                  type="submit"
                  className="w-full my-4 bg-purple-700 hover:bg-purple-800 text-white py-2 rounded-lg"
                >
                  Update
                </button>
              )}
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateProfileDialog;
