import { useState } from "react";
import TaskList from "./TaskList";
import "./styles.css";

export default function App() {
  const [tasks, setTasks] = useState<string[]>(["Learn React", "Build an app"]);
  const [newTask, setNewTask] = useState("");

  const addTask = () => {
    if (newTask.trim() === "") return;
    setTasks([...tasks, newTask.trim()]);
    setNewTask("");
  };

  // Function to delete a task by index
  const deleteTask = (indexToDelete: number) => {
    setTasks(tasks.filter((_, index) => index !== indexToDelete));
  };

  return (
    <div className="App">
      <h1>This is Alex, My First React App</h1>

      <input
        type="text"
        placeholder="Enter a new task"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Add Task</button>

      <TaskList tasks={tasks} onDelete={deleteTask} />
    </div>
  );
}
