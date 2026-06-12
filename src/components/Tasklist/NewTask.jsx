import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const NewTask = ({
  TasklistOfLoggedInuserData,
  taskIndex,
  LoggedInuserData,
}) => {
  const { employees, setEmployees } = useContext(AuthContext);

  const handleAccept = () => {
    const updatedEmployees = [...employees];

    const emp = updatedEmployees.find((item) => item.id == LoggedInuserData.id);

    const task = emp.tasks[taskIndex];

    task.newTask = false;
    task.active = true;

    emp.taskCounts.newTask -= 1;
    emp.taskCounts.active += 1;

    setEmployees(updatedEmployees);

    localStorage.setItem("employees", JSON.stringify(updatedEmployees));
  };

  return (
    <div className="shrink-0 min-w-70 min-h-62.5 bg-amber-900 rounded-xl p-5">
      <div className="flex justify-between items-center ">
        <div className="bg-red-900 px-8 py-2 rounded font-bold">
          {TasklistOfLoggedInuserData.category}
        </div>

        <div className="flex flex-col items-end">
          <h3 className="text-yellow-300 font-bold">New Task</h3>
          <h4 className="text-sm">{TasklistOfLoggedInuserData.taskDate}</h4>
        </div>
      </div>

      <h2 className="text-2xl mt-5 font-semibold">
        {TasklistOfLoggedInuserData.taskTitle}
      </h2>

      <p className="text-sm mt-2">
        {TasklistOfLoggedInuserData.taskDescription}
      </p>

      <div className="flex justify-center gap-5 mt-4">
        <button
          onClick={handleAccept}
          className="bg-blue-500 text-white px-[12%] py-[1%] rounded-xl font-bold"
        >
          Accept
        </button>
      </div>
    </div>
  );
};

export default NewTask;
