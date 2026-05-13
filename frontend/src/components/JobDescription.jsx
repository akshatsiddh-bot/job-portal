import React, { useState } from "react";

const JobDescription = () => {
  const [applied, setApplied] = useState(false);

  return (
    <div className="max-w-7xl mx-auto my-10 px-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="font-bold text-2xl">Frontend Developer</h1>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mt-4">
            <span className="text-blue-700 font-bold bg-blue-100 px-3 py-1 rounded-full text-sm">
              3 Positions
            </span>

            <span className="text-red-600 font-bold bg-red-100 px-3 py-1 rounded-full text-sm">
              Full Time
            </span>

            <span className="text-purple-700 font-bold bg-purple-100 px-3 py-1 rounded-full text-sm">
              12 LPA
            </span>
          </div>
        </div>

        {/* Apply Button */}
        <button
          onClick={() => setApplied(true)}
          disabled={applied}
          className={`px-6 py-2 rounded-lg font-medium text-white transition 
            ${
              applied
                ? "bg-gray-500 cursor-not-allowed"
                : "bg-purple-700 hover:bg-purple-800"
            }`}
        >
          {applied ? "Applied" : "Apply Now"}
        </button>
      </div>

      {/* Divider */}
      <h2 className="border-b-2 border-gray-300 font-medium py-4 mt-6 text-lg">
        Job Description
      </h2>

      {/* Details */}
      <div className="my-4 space-y-3 text-gray-800">
        <p>
          <span className="font-bold text-black">Role:</span>
          <span className="pl-4">Frontend Developer</span>
        </p>

        <p>
          <span className="font-bold text-black">Location:</span>
          <span className="pl-4">Bangalore, India</span>
        </p>

        <p>
          <span className="font-bold text-black">Description:</span>
          <span className="pl-4">
            We are looking for a skilled Frontend Developer proficient in React,
            JavaScript, and modern UI frameworks.
          </span>
        </p>

        <p>
          <span className="font-bold text-black">Experience:</span>
          <span className="pl-4">2 — 4 years</span>
        </p>

        <p>
          <span className="font-bold text-black">Salary:</span>
          <span className="pl-4">12 LPA</span>
        </p>

        <p>
          <span className="font-bold text-black">Total Applicants:</span>
          <span className="pl-4">47</span>
        </p>

        <p>
          <span className="font-bold text-black">Posted Date:</span>
          <span className="pl-4">2025-02-10</span>
        </p>
      </div>
    </div>
  );
};

export default JobDescription;
