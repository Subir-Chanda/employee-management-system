import React, { createContext, useState } from "react";
import { getLocalStorage } from "../utils/LocalStorage";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  // ✅ Load immediately on first render
  const [employees, setEmployees] = useState(
    getLocalStorage("employees") || [],
  );

  const [admin, setAdmin] = useState(getLocalStorage("admin") || []);

  return (
    <AuthContext.Provider
      value={{
        employees,
        setEmployees,
        admin,
        setAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
