import React from "react";

const CompleteTask = ({ TasklistOfLoggedInuserData }) => {
  return (
    // <div className="shrink-0 min-w-70 max-w-[320px] h-auto bg-slate-600 rounded-xl p-5">
    <div className="shrink-0 min-w-70 min-h-62.5 bg-zinc-700 rounded-xl p-5">
      <div className="flex justify-between items-center ">
        <div className="bg-red-900 px-8 py-2 rounded font-bold">
          {TasklistOfLoggedInuserData.category}
        </div>
        <div className="flex flex-col items-end">
          <h3 className="text-yellow-300 font-bold">Completed Task</h3>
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
        <button className="bg-green-500 text-white px-[25%] py-[1%] rounded-xl font-bold">
          Completed
        </button>
      </div>
    </div>
  );
};

export default CompleteTask;
