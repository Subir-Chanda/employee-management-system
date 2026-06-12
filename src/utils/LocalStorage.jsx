const employees = [
  {
    id: 1,
    firstName: "Amit",
    email: "e@e",
    password: "123",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Update Website",
        taskDescription: "Revamp the homepage design.",
        taskDate: "2024-10-12",
        category: "Design",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Fix Login Bug",
        taskDescription: "Resolve user login issue.",
        taskDate: "2024-10-14",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Banner",
        taskDescription: "Design a new banner.",
        taskDate: "2024-10-18",
        category: "Design",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress images for faster load.",
        taskDate: "2024-10-19",
        category: "Design",
      },
    ],
  },

  {
    id: 2,
    firstName: "Rahul",
    email: "employee2@example.com",
    password: "456",
    taskCounts: {
      active: 1,
      newTask: 0,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Write Report",
        taskDescription: "Prepare monthly sales report.",
        taskDate: "2024-10-11",
        category: "Reports",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Data Entry",
        taskDescription: "Update customer database.",
        taskDate: "2024-10-10",
        category: "Admin",
      },
    ],
  },

  {
    id: 3,
    firstName: "Priya",
    email: "employee3@example.com",
    password: "789",
    taskCounts: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Deploy App",
        taskDescription: "Deploy to production.",
        taskDate: "2024-10-09",
        category: "DevOps",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Code Review",
        taskDescription: "Review teammate code.",
        taskDate: "2024-10-08",
        category: "Development",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Server Check",
        taskDescription: "Monitor server uptime.",
        taskDate: "2024-10-20",
        category: "IT",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Setup CI/CD",
        taskDescription: "Configure pipeline.",
        taskDate: "2024-10-21",
        category: "DevOps",
      },
    ],
  },

  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@example.com",
    password: "101",
    taskCounts: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Client Meeting",
        taskDescription: "Project discussion.",
        taskDate: "2024-10-15",
        category: "Management",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Send Invoice",
        taskDescription: "Send invoice.",
        taskDate: "2024-10-13",
        category: "Finance",
      },
      {
        active: false,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Budget Planning",
        taskDescription: "Plan next month budget.",
        taskDate: "2024-10-21",
        category: "Finance",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Vendor Follow-up",
        taskDescription: "Pending vendor call.",
        taskDate: "2024-10-22",
        category: "Management",
      },
    ],
  },

  {
    id: 5,
    firstName: "Arjun",
    email: "employee5@example.com",
    password: "202",
    taskCounts: {
      active: 2,
      newTask: 0,
      completed: 0,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Customer Support",
        taskDescription: "Handle tickets.",
        taskDate: "2024-10-17",
        category: "Support",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Backup Data",
        taskDescription: "System backup failed.",
        taskDate: "2024-10-16",
        category: "IT",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Chat Assistance",
        taskDescription: "Live chat support.",
        taskDate: "2024-10-22",
        category: "Support",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    firstName: "Vikram",
    email: "a@a",
    password: "123",
  },
  {
    id: 2,
    firstName: "Anjali",
    email: "b@b",
    password: "123",
  },
];
export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};
// export const getLocalStorage = () => {
//   const employeedata = localStorage.getItem("employees");
//   const adminData = localStorage.getItem("admin");
//   console.log("getLocalStorage - Employees:", JSON.parse(employeedata));
//   console.log("getLocalStorage - Admin:", JSON.parse(adminData));

//   return [JSON.parse(employeedata), JSON.parse(adminData)];
// };
export const getLocalStorage = (key) => {
  const data = localStorage.getItem(key);

  console.log("getLocalStorage:", key, JSON.parse(data));

  return data ? JSON.parse(data) : null;
};
