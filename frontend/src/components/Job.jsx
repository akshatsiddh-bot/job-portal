import React from "react";
import { useNavigate } from "react-router-dom";

const Job = () => {
  const navigate = useNavigate();
  const JobId = "sdadfsasfd";

  return (
    <div className="group bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
      {/* top bar */}
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>2 days ago</span>

        <button className="p-2 rounded-full hover:bg-gray-100 transition">
          🔖
        </button>
      </div>

      {/* company */}
      <div className="flex items-center gap-3 mt-4">
        <img
          src="https://via.placeholder.com/48"
          alt="logo"
          className="w-12 h-12 rounded-full object-cover border"
        />

        <div>
          <p className="font-semibold text-gray-900">Google</p>
          <p className="text-xs text-gray-500">Bangalore, India</p>
        </div>
      </div>

      {/* title */}
      <h2 className="mt-4 text-lg font-bold text-gray-900 group-hover:text-purple-700 transition">
        Frontend Developer
      </h2>

      {/* description */}
      <p className="mt-2 text-sm text-gray-600 line-clamp-2">
        Build scalable React apps, optimize performance, and craft beautiful
        user interfaces with Tailwind CSS.
      </p>

      {/* badges */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="px-3 py-1 text-xs font-semibold bg-blue-50 text-blue-700 rounded-full">
          3 Positions
        </span>

        <span className="px-3 py-1 text-xs font-semibold bg-red-50 text-red-600 rounded-full">
          Full Time
        </span>

        <span className="px-3 py-1 text-xs font-semibold bg-purple-50 text-purple-700 rounded-full">
          12 LPA
        </span>
      </div>

      {/* buttons */}
      <div className="flex gap-3 mt-5">
        <button
          className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
          onClick={() => navigate(`/description/${JobId}`)}
        >
          Details
        </button>

        <button className="flex-1 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition">
          Save
        </button>
      </div>
    </div>
  );
};

export default Job;
