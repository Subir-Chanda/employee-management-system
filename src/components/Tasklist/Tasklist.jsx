import React from "react";
import AcceptTask from "./AcceptTask";
import NewTask from "./NewTask";
import CompleteTask from "./CompleteTask";
import FailedTask from "./FailedTask";

const Tasklist = ({ LoggedInuserData }) => {
  return (
    <div
      id="tasklist"
      className="overflow-x-auto h-[55%] w-full py-5 mt-10 flex flex-nowrap gap-5 items-start"
    >
      {LoggedInuserData.tasks.map((elem, index) => {
        if (elem.active) {
          return (
            <AcceptTask
              key={index}
              taskIndex={index}
              LoggedInuserData={LoggedInuserData}
              TasklistOfLoggedInuserData={elem}
            />
          );
        }

        if (elem.newTask) {
          return (
            <NewTask
              key={index}
              taskIndex={index}
              LoggedInuserData={LoggedInuserData}
              TasklistOfLoggedInuserData={elem}
            />
          );
        }

        if (elem.completed) {
          return <CompleteTask key={index} TasklistOfLoggedInuserData={elem} />;
        }

        if (elem.failed) {
          return <FailedTask key={index} TasklistOfLoggedInuserData={elem} />;
        }

        return null;
      })}
    </div>
  );
};

export default Tasklist;
