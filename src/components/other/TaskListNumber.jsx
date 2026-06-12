import React from "react";

const TaskListNumber = ({ LoggedInuserData }) => {
  return (
    <div
      id="tasklistnumbers"
      className="overflow-x-auto flex justify-between screen gap-5 mt-10 flex-none items-start"
    >
      <div className="bg-gray-400 py-6 px-9 w-[45%] flex flex-col rounded-xl">
        <h2 className="text-3xl font-semibold">
          {LoggedInuserData?.taskCounts?.newTask || 0}
        </h2>
        <h3 className="text-2xl font-medium mt-3">new tasks</h3>
      </div>
      <div className="bg-blue-400 py-6 px-9 w-[45%] flex flex-col rounded-xl">
        <h2 className="text-3xl font-semibold">
          {LoggedInuserData?.taskCounts?.active || 0}
        </h2>
        <h3 className="text-2xl font-medium mt-3">accepted tasks</h3>
      </div>
      <div className="bg-green-400 py-6 px-9 w-[45%] flex flex-col rounded-xl">
        <h2 className="text-3xl font-semibold">
          {LoggedInuserData?.taskCounts?.completed || 0}
        </h2>
        <h3 className="text-2xl font-medium mt-3">completed tasks</h3>
      </div>
      <div className="bg-red-400 py-6 px-9 w-[45%] flex flex-col rounded-xl">
        <h2 className="text-3xl font-semibold">
          {LoggedInuserData?.taskCounts?.failed || 0}
        </h2>
        <h3 className="text-2xl font-medium mt-3">failed tasks</h3>
      </div>
    </div>
  );
};

export default TaskListNumber;
