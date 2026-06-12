import React, { useContext } from "react";
import Header from "../other/Header";
import TaskListNumber from "../other/TaskListNumber";
import Tasklist from "../Tasklist/Tasklist";
import { AuthContext } from "../../context/AuthProvider";

const EmployeeDashboard = ({ LoggedInuserData, logoutuser }) => {
  const { employees } = useContext(AuthContext);

  const freshUser = employees.find((emp) => emp.id == LoggedInuserData.id);

  return (
    <div>
      <div className="p-20 bg-[#1c1c1c] text-white h-screen">
        <Header LoggedInuserData={freshUser} logoutuser={logoutuser} />
        <TaskListNumber LoggedInuserData={freshUser} />
        <Tasklist LoggedInuserData={freshUser} />
      </div>
    </div>
  );
};

export default EmployeeDashboard;
