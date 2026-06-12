import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  // ✅ CHANGED
  const { employees } = useContext(AuthContext);

  return (
    <div className="w-full flex-1 p-4 text-white bg-[#1c1c1c] rounded-xl">
      {/* Header */}
      <div className="flex items-center gap-2 mb-3 sticky top-0 bg-[#1c1c1c] py-2">
        <h2 className="w-1/5 bg-amber-400 text-center text-sm py-2 rounded">
          Names
        </h2>
        <h2 className="w-1/5 bg-blue-700 text-center text-sm py-2 rounded">
          Accepted
        </h2>
        <h2 className="w-1/5 bg-amber-400 text-center text-sm py-2 rounded">
          New
        </h2>
        <h2 className="w-1/5 bg-blue-700 text-center text-sm py-2 rounded">
          Failed
        </h2>
        <h2 className="w-1/5 bg-amber-400 text-center text-sm py-2 rounded">
          Completed
        </h2>
      </div>

      {/* Data */}
      <div id="Alltask" className="h-24 overflow-auto pr-1">
        {employees.map((employee, index) => (
          <div
            key={index}
            className="border border-gray-600 px-2 py-2 rounded flex items-center gap-2 mb-2"
          >
            <h3 className="w-1/5 text-center text-sm">{employee.firstName}</h3>

            <h3 className="w-1/5 text-center text-sm">
              {employee.taskCounts.active}
            </h3>

            <h3 className="w-1/5 text-center text-sm">
              {employee.taskCounts.newTask}
            </h3>

            <h3 className="w-1/5 text-center text-sm">
              {employee.taskCounts.failed}
            </h3>

            <h3 className="w-1/5 text-center text-sm">
              {employee.taskCounts.completed}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AllTask;
