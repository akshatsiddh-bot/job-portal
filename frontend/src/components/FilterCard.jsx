import React from "react";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "FullStack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0–40k", "40k–1 lakh", "1–5 lakh"],
  },
];

const FilterCard = () => {
  return (
    <div className="w-full bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-bold mb-5">Filter Jobs</h2>

      {filterData.map((group, index) => (
        <div key={index} className="mb-6">
          <p className="font-semibold mb-3 text-gray-800">{group.filterType}</p>

          <div className="space-y-2 text-sm">
            {group.array.map((item, idx) => (
              <label
                key={idx}
                className="flex  items-center gap-2 cursor-pointer text-gray-600 hover:text-black"
              >
                <input
                  type="radio"
                  name={group.filterType}
                  className="w-4 h-4 accent-purple-700"
                />
                {item}
              </label>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FilterCard;
