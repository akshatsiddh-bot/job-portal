import React, { useState } from "react";
import AppliedJobTable from "./AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";

const Profile = () => {
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const skills = user.profile?.skills || [];

  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 rounded-2xl my-5 p-8">
        {/* Top Section */}
        <div className="flex justify-between">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <img
              src="https://www.shutterstock.com/image-vector/circle-line-simple-design-logo-600nw-2174926871.jpg"
              alt="profile"
              className="h-24 w-24 rounded-full object-cover"
            />

            {/* Name + Bio */}
            <div>
              <h1 className="font-medium text-xl">{user?.fullname}</h1>
              <p className="text-gray-600">{user?.profile?.bio}</p>
            </div>
          </div>

          {/* Edit Button */}
          <button
            className="border px-3 py-2 rounded-lg hover:bg-gray-100"
            onClick={() => setOpen(true)}
          >
            ✏️
          </button>
        </div>

        {/* Contact Info */}
        <div className="my-5">
          <div className="flex items-center gap-3 my-2">
            <span>📧</span>
            <span>{user?.email}</span>
          </div>

          <div className="flex items-center gap-3 my-2">
            <span>📞</span>
            <span>{user?.phoneNumber}</span>
          </div>
        </div>

        {/* Skills */}
        <div className="my-5">
          <h1 className="font-semibold mb-2">Skills</h1>

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-200 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No skills added</p>
          )}
        </div>

        {/* Resume */}
        <div className="max-w-sm">
          <h2 className="text-md font-bold mb-1">Resume</h2>

          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noreferrer"
            className="text-blue-500 hover:underline"
          >
            {/* {user?.profile?.resumeOriginalName} */}
            John Doe Resume
          </a>
        </div>
      </div>

      {/* Applied Jobs Section */}
      <AppliedJobTable />

      <UpdateProfileDialog open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
