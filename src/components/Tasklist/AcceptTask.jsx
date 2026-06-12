import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AcceptTask = ({
  TasklistOfLoggedInuserData,
  taskIndex,
  LoggedInuserData,
}) => {
  const { employees, setEmployees } = useContext(AuthContext);

  const handleDone = () => {
    const updatedEmployees = [...employees];

    const emp = updatedEmployees.find((item) => item.id == LoggedInuserData.id);

    const task = emp.tasks[taskIndex];

    task.active = false;
    task.completed = true;

    emp.taskCounts.active -= 1;
    emp.taskCounts.completed += 1;

    setEmployees(updatedEmployees);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  const handleFail = () => {
    const updatedEmployees = [...employees];

    const emp = updatedEmployees.find((item) => item.id == LoggedInuserData.id);

    const task = emp.tasks[taskIndex];

    task.active = false;
    task.failed = true;

    emp.taskCounts.active -= 1;
    emp.taskCounts.failed += 1;

    setEmployees(updatedEmployees);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  return (
    <div className="shrink-0 min-w-70 min-h-62.5 bg-teal-600 rounded-xl p-5">
      <div className="flex justify-between items-center ">
        <div className="bg-red-900 px-8 py-2 rounded font-bold">
          {TasklistOfLoggedInuserData.category}
        </div>

        <div className="flex flex-col items-end">
          <h3 className="text-yellow-300 font-bold">Accepted Task</h3>
          <h4 className="text-sm">{TasklistOfLoggedInuserData.taskDate}</h4>
        </div>
      </div>

      <h2 className="text-2xl mt-5 font-semibold">
        {TasklistOfLoggedInuserData.taskTitle}
      </h2>

      <p className="text-sm mt-2">
        {TasklistOfLoggedInuserData.taskDescription}
      </p>

      <div className="flex justify-between gap-5 mt-4">
        <button
          onClick={handleDone}
          className="bg-green-500 text-white px-[12%] py-[1%] rounded-xl font-bold"
        >
          Done
        </button>

        <button
          onClick={handleFail}
          className="bg-red-500 text-white px-[12%] py-[1%] rounded-xl font-bold"
        >
          Failed
        </button>
      </div>
    </div>
  );
};

export default AcceptTask;
