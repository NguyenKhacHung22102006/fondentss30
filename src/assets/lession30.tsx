import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = "http://localhost:3001/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    const res = await axios.get(API_URL);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!newTask.trim()) return;
    await axios.post(API_URL, { title: newTask, completed: false });
    setNewTask("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await axios.patch(`${API_URL}/${task.id}`, { completed: !task.completed });
    fetchTasks();
  };

  const editTask = async (id) => {
    const newTitle = prompt("Nhập tên mới:");
    if (newTitle) {
      await axios.patch(`${API_URL}/${id}`, { title: newTitle });
      fetchTasks();
    }
  };

  const deleteCompleted = async () => {
    const completed = tasks.filter((t) => t.completed);
    for (let task of completed) {
      await axios.delete(`${API_URL}/${task.id}`);
    }
    fetchTasks();
  };

  const deleteAll = async () => {
    for (let task of tasks) {
      await axios.delete(`${API_URL}/${task.id}`);
    }
    fetchTasks();
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.completed;
    if (filter === "active") return !t.completed;
    return true;
  });

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h1 className="text-xl font-bold text-center mb-4">Quản lý công việc</h1>

        <div className="flex mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Nhập tên công việc"
            className="flex-1 border p-2 rounded-l"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 rounded-r"
          >
            Thêm
          </button>
        </div>

        <div className="flex justify-between mb-4">
          <button onClick={() => setFilter("all")} className="px-3 py-1 border rounded">Tất cả</button>
          <button onClick={() => setFilter("completed")} className="px-3 py-1 border rounded">Hoàn thành</button>
          <button onClick={() => setFilter("active")} className="px-3 py-1 border rounded">Đang thực hiện</button>
        </div>

        <ul>
          {filteredTasks.map((task) => (
            <li key={task.id} className="flex items-center justify-between mb-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task)}
                />
                <span className={task.completed ? "line-through" : ""}>
                  {task.title}
                </span>
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() => editTask(task.id)}
                  className="text-yellow-500"
                >
                  sua
                </button>
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-red-500"
                >
                  xoa
                </button>
              </div>
            </li>
          ))}
        </ul>

        <div className="flex justify-between mt-4">
          <button
            onClick={deleteCompleted}
            className="bg-red-500 text-white px-2 py-1 rounded"
          >
            Xóa đã hoàn thành
          </button>
          <button
            onClick={deleteAll}
            className="bg-red-600 text-white px-2 py-1 rounded"
          >
            Xóa tất cả
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
