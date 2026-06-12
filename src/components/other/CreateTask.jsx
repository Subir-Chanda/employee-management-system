import React, { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthProvider";

const CreateTask = () => {
  // ✅ Changed: use global context
  const { employees, setEmployees } = useContext(AuthContext);

  const [firstName, setfirstName] = useState("");
  const [employeeId, setemployeeId] = useState("");
  const [taskTitle, settaskTitle] = useState("");
  const [date, setdate] = useState("");
  const [taskDescription, settaskDescription] = useState("");
  const [category, setcategory] = useState("");

  const [Task, setTask] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTask = {
      active: false,
      newTask: true,
      completed: false,
      failed: false,
      taskTitle,
      taskDescription,
      taskDate: date,
      category,
      employeeId,
      firstName,
    };

    setTask(newTask);

    // ✅ Changed: use context data instead of localStorage getItem
    const updatedEmployees = [...employees];

    const data = updatedEmployees.find((emp) => emp.id == employeeId);

    if (data) {
      data.tasks = data.tasks || [];
      data.tasks.push(newTask);

      data.taskCounts.newTask = (data.taskCounts.newTask || 0) + 1;

      // ✅ Changed: update global state
      setEmployees(updatedEmployees);

      // keep localStorage save
      localStorage.setItem("employees", JSON.stringify(updatedEmployees));

      alert("Task created successfully!");
      console.log("Updated Employees:", updatedEmployees);
    } else {
      alert("Employee ID not found. Please enter a valid ID.");
    }

    setfirstName("");
    setemployeeId("");
    settaskTitle("");
    setdate("");
    settaskDescription("");
    setcategory("");
  };

  return (
    <div className="h-[55%]">
      <div className="bg-[#1c1c1c] w-full h-full rounded-xl">
        <form
          onSubmit={(e) => {
            handleSubmit(e);
          }}
          className="flex w-full h-full justify-between items-start px-4 py-4 gap-4"
        >
          {/* Left Section */}
          <div className="w-1/2 h-full flex flex-col gap-3">
            <div className="w-full flex flex-col gap-2">
              <h3 className="text-sm font-medium">Assigned To</h3>
              <input
                value={firstName}
                onChange={(e) => {
                  setfirstName(e.target.value);
                }}
                required
                type="text"
                placeholder="Enter employee name"
                className="px-2 py-2 outline-none bg-transparent text-sm w-full rounded border border-gray-500"
              />
            </div>

            <div className="w-full flex flex-col gap-2">
              <h3 className="text-sm font-medium">Task Title</h3>
              <input
                value={taskTitle}
                onChange={(e) => {
                  settaskTitle(e.target.value);
                }}
                required
                className="px-2 py-2 outline-none bg-transparent text-sm w-full rounded border border-gray-500"
                type="text"
                placeholder="make a ui design"
              />
            </div>

            <div className="w-full flex flex-col gap-2">
              <h3 className="text-sm font-medium">Date</h3>
              <input
                value={date}
                onChange={(e) => {
                  setdate(e.target.value);
                }}
                required
                type="date"
                className="px-2 py-2 outline-none bg-transparent text-sm w-full rounded border border-gray-500"
              />
            </div>

            <div className="w-full flex flex-col gap-2">
              <h3 className="text-sm font-medium">Category</h3>
              <input
                value={category}
                onChange={(e) => {
                  setcategory(e.target.value);
                }}
                required
                type="text"
                placeholder="design, dev, etc."
                className="px-2 py-2 outline-none bg-transparent text-sm w-full rounded border border-gray-500"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="w-[45%] h-full flex flex-col gap-3">
            <div className="w-full flex flex-col gap-2">
              <h3 className="text-sm font-medium">Employee ID</h3>
              <input
                value={employeeId}
                onChange={(e) => {
                  setemployeeId(e.target.value);
                }}
                required
                type="text"
                placeholder="Enter employee ID"
                className="px-2 py-2 outline-none bg-transparent text-sm w-full rounded border border-gray-500"
              />
            </div>

            <div className="w-full flex-1 flex flex-col gap-2">
              <h3 className="text-sm font-medium">Description</h3>
              <textarea
                value={taskDescription}
                onChange={(e) => {
                  settaskDescription(e.target.value);
                }}
                required
                placeholder="Task description"
                className="w-full flex-1 bg-transparent outline-none border border-gray-500 rounded p-2 text-sm resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-green-500 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded text-sm cursor-pointer transition duration-300"
            >
              Create Task
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTask;
