import React from "react";

const LatestJobCards = () => {
  return (
    <div
      className="
        p-5
        rounded-xl
        border border-gray-200
        bg-white
        shadow-sm
        hover:shadow-lg
        hover:-translate-y-1
        transition
        cursor-pointer
      "
    >
      {/* company */}
      <div className="mb-3">
        <h1 className="font-medium text-lg">Google</h1>
        <p className="text-sm text-gray-500">India</p>
      </div>

      {/* job info */}
      <div>
        <h2 className="font-bold text-lg my-2">Frontend Developer</h2>
        <p className="text-sm text-gray-600 line-clamp-2">
          We are looking for a React developer who can build scalable UI and
          ship production features fast.
        </p>
      </div>

      {/* badges */}
      <div className="flex flex-wrap gap-2 mt-4">
        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">
          12 Positions
        </span>

        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-600">
          Full Time
        </span>

        <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-700">
          12 LPA
        </span>
      </div>
    </div>
  );
};

export default LatestJobCards;
