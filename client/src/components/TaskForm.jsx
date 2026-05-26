import { useState } from "react";
import API from "../api/axios";

function TaskForm({ refreshTasks }) {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/tasks", { title });
      setTitle("");
      refreshTasks();
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter new task..."
        className="flex-1 p-3 rounded-xl border shadow-sm"
      />

      <button className="bg-blue-500 text-white px-4 rounded-xl hover:bg-blue-600">
        Add
      </button>
    </form>
  );
}

export default TaskForm;