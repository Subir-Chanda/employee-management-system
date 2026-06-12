import React, { use, useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { getLocalStorage, setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  useEffect(() => {
    if (!localStorage.getItem("employees")) {
      setLocalStorage();
      getLocalStorage();
    }
  }, []);

  const [user, setUser] = useState(null);
  const [LoggedInuserData, setLoggedInuserData] = useState(null);

  // ✅ Get latest global data from context
  const { employees, admin } = useContext(AuthContext);

  useEffect(() => {
    const LoggedInUser = getLocalStorage("loggedInUser");

    if (LoggedInUser) {
      setUser(LoggedInUser.role);
      setLoggedInuserData(LoggedInUser.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    const adminUser = admin.find(
      (adm) => adm.email === email && adm.password === password,
    );

    if (adminUser) {
      setUser("admin");
      setLoggedInuserData(adminUser);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "admin",
          data: adminUser,
        }),
      );

      return;
    }

    const employeeUser = employees.find(
      (emp) => emp.email === email && emp.password === password,
    );

    if (employeeUser) {
      setUser("employee");
      setLoggedInuserData(employeeUser);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          role: "employee",
          data: employeeUser,
        }),
      );

      return;
    }

    alert("Invalid credentials");
  };

  const logoutuser = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setLoggedInuserData(null);
  };

  return (
    <>
      {!user && <Login handleLogin={handleLogin} />}

      {user === "employee" && (
        <EmployeeDashboard
          LoggedInuserData={LoggedInuserData}
          logoutuser={logoutuser}
        />
      )}

      {user === "admin" && (
        <AdminDashboard
          LoggedInuserData={LoggedInuserData}
          logoutuser={logoutuser}
        />
      )}
    </>
  );
};

export default App;
