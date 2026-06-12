import React from "react";

const Header = ({ LoggedInuserData, logoutuser }) => {
  return (
    <div className="flex items-center justify-between ">
      <h1 className="text-xl font-medium">
        Welcome
        <br />
        <span className="text-5xl font-bold">
          {LoggedInuserData?.firstName || "Employee"}
          <span className="text-5xl">👋</span>
        </span>
      </h1>
      <button
        onClick={logoutuser}
        className="bg-red-500 px-3 py-4 text-white font-bold rounded-xl cursor-pointer hover:bg-red-700 transition duration-300"
      >
        Log Out
      </button>
    </div>
  );
};

export default Header;
