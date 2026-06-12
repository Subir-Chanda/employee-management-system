// import React from "react";
// import Header from "../other/Header";
// import CreateTask from "../other/CreateTask";
// import AllTask from "../other/AllTask";

// const AdminDashboard = ({ LoggedInuserData, logoutuser }) => {
//   console.log("AdminDashboard received LoggedInuserData:", LoggedInuserData);
//   return (
//     <div className="h-screen w-full p-6 text-white bg-black">
//       <Header LoggedInuserData={LoggedInuserData} logoutuser={logoutuser} />
//       <CreateTask />
//       <AllTask />
//     </div>
//   );
// };

// export default AdminDashboard;
import React from "react";
import Header from "../other/Header";
import CreateTask from "../other/CreateTask";
import AllTask from "../other/AllTask";
import { AuthContext } from "../../context/AuthProvider";
import { useContext } from "react";

const AdminDashboard = ({ LoggedInuserData, logoutuser }) => {
  const { employees } = useContext(AuthContext);

  return (
    <div className="h-screen w-full p-6 text-white bg-black flex flex-col gap-4 overflow-hidden">
      <Header LoggedInuserData={LoggedInuserData} logoutuser={logoutuser} />

      <CreateTask />

      <AllTask />
    </div>
  );
};

export default AdminDashboard;
