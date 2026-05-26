// import API from "../api/axios";

// function TaskCard({ tasks, refreshTasks }) {
//   const toggleComplete = async (task) => {
//     await API.put(`/tasks/${task._id}`, {
//       completed: !task.completed,
//     });

//     refreshTasks();
//   };

//   const deleteTask = async (id) => {
//     await API.delete(`/tasks/${id}`);
//     refreshTasks();
//   };

//   return (
//     <div className="space-y-3">
//       {tasks?.map((task) => (
//         <div
//           key={task._id}
//           className="flex justify-between items-center p-4 bg-white rounded-xl shadow"
//         >
//           <span
//             className={`cursor-pointer ${
//               task.completed ? "line-through text-gray-400" : ""
//             }`}
//             onClick={() => toggleComplete(task)}
//           >
//             {task.title}
//           </span>

//           <button
//             onClick={() => deleteTask(task._id)}
//             className="text-red-500 hover:text-red-700"
//           >
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default TaskCard;

import { useState } from "react";

import API from "../api/axios";

function TaskCard({ tasks, refreshTasks }) {

  const [editingId, setEditingId] = useState(null);

  const [updatedTitle, setUpdatedTitle] = useState("");

  // TOGGLE COMPLETE
  const toggleComplete = async (task) => {

    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });

    refreshTasks();
  };

  // DELETE TASK
  const deleteTask = async (id) => {

    await API.delete(`/tasks/${id}`);

    refreshTasks();
  };

  // START EDIT
  const startEdit = (task) => {

    setEditingId(task._id);

    setUpdatedTitle(task.title);
  };

  // UPDATE TASK
  const updateTask = async (id) => {

    await API.put(`/tasks/${id}`, {
      title: updatedTitle,
    });

    setEditingId(null);

    refreshTasks();
  };

  return (
    <div className="space-y-3">

      {tasks?.map((task) => (

        <div
          key={task._id}
          className="flex justify-between items-center p-4 bg-white rounded-xl shadow"
        >

          <div className="flex-1">

            {editingId === task._id ? (

              <input
                type="text"
                value={updatedTitle}
                onChange={(e) =>
                  setUpdatedTitle(e.target.value)
                }
                className="border rounded-lg px-3 py-2 w-full"
              />

            ) : (

              <span
                className={`cursor-pointer ${
                  task.completed
                    ? "line-through text-gray-400"
                    : ""
                }`}
                onClick={() => toggleComplete(task)}
              >
                {task.title}
              </span>

            )}

          </div>

          <div className="flex gap-2 ml-4">

            {editingId === task._id ? (

              <button
                onClick={() => updateTask(task._id)}
                className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
              >
                Save
              </button>

            ) : (

              <button
                onClick={() => startEdit(task)}
                className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-lg"
              >
                Edit
              </button>

            )}

            <button
              onClick={() => deleteTask(task._id)}
              className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
            >
              Delete
            </button>

          </div>

        </div>
      ))}

    </div>
  );
}

export default TaskCard;