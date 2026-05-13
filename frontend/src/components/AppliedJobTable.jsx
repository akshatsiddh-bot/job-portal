import React from "react";

const AppliedJobTable = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl p-8">
      <h1 className="font-bold text-lg mb-5">Applied Jobs</h1>

      {/* Static Table */}
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Company</th>
            <th className="p-3 text-left">Role</th>
            <th className="p-3 text-left">Status</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-t">
            <td className="p-3">Google</td>
            <td className="p-3">Frontend Developer</td>
            <td className="p-3 text-green-600 font-medium">Applied</td>
          </tr>

          <tr className="border-t">
            <td className="p-3">Microsoft</td>
            <td className="p-3">React Developer</td>
            <td className="p-3 text-yellow-600 font-medium">Interview</td>
          </tr>

          <tr className="border-t">
            <td className="p-3">Amazon</td>
            <td className="p-3">UI Engineer</td>
            <td className="p-3 text-red-600 font-medium">Rejected</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default AppliedJobTable;
