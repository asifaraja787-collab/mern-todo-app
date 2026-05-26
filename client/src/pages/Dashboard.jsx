// import { useEffect, useContext } from "react";
// import Navbar from "../components/Navbar";
// import TaskForm from "../components/TaskForm";
// import TaskCard from "../components/TaskCard";
// import API from "../api/axios";
// import { TaskContext } from "../context/TaskContext";
// function Dashboard() {
//   const { tasks, setTasks } = useContext(TaskContext);

//   const fetchTasks = async () => {
//     try {
//       const { data } = await API.get("/tasks");
//       setTasks(data);
//     } catch (err) {
//       console.log(err.message);
//     }
//   };

//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100">
//       <Navbar />

//       <div className="max-w-3xl mx-auto p-6">
//         <TaskForm refreshTasks={fetchTasks} />
//         <TaskCard tasks={tasks} refreshTasks={fetchTasks} />
//       </div>
//     </div>
//   );
// }

// export default Dashboard;
import { useEffect, useContext } from "react";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import API from "../api/axios";
import { TaskContext } from "../context/TaskContext";

function Dashboard() {

  const { tasks, setTasks } = useContext(TaskContext);

  const fetchTasks = async () => {
    try {

      const { data } = await API.get("/tasks");

      setTasks(data);

    } catch (err) {

      console.log(err.message);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-slate-100 to-blue-100">

      <Navbar />

      {/* MAIN CONTENT */}
      <div className="max-w-3xl mx-auto p-6 flex-1 w-full">

        <TaskForm refreshTasks={fetchTasks} />

        <TaskCard
          tasks={tasks}
          refreshTasks={fetchTasks}
        />

      </div>

      {/* FOOTER */}
      <footer className="bg-white shadow-inner py-4 mt-10">

        <div className="max-w-3xl mx-auto text-center text-gray-600 text-sm">

          © 2026 Todo App • Built with React, Node.js, Express & MongoDB

        </div>

      </footer>

    </div>
  );
}

export default Dashboard;