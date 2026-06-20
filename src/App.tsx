import { useState, useRef } from "react";
import "./App.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import axios from "axios";


function App() {

  const inputRef = useRef<HTMLInputElement>(null);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState<string[]>([]);


  const navigate = useNavigate();

  // const addTask = () => {
  //   if (task.trim() === "") return;

  //   const updatedTasks = [...tasks, task];

  //   setTasks(updatedTasks);

  //   localStorage.setItem(
  //     "tasks",
  //     JSON.stringify(updatedTasks)
  //   );

  //   setTask("");
  //   inputRef.current?.focus();
  // };

  const addTask = async () => {
    if (task.trim() === "") return;

    try {
      await axios.post(
        "http://localhost:5000/tasks",
        {
          task: task,
        }
      );

      alert("Task Added Successfully");

      setTask("");
    } catch (error) {
      console.log("ERROR:", error);
    }
  };

  useEffect(() => {
    const loadTasks = () => {
      const savedTasks = JSON.parse(
        localStorage.getItem("tasks") || "[]"
      );

      setTasks(savedTasks);

      inputRef.current?.focus();
    };

    loadTasks();

    window.addEventListener("focus", loadTasks);

    return () => {
      window.removeEventListener("focus", loadTasks);
    };
  }, []);

  const deleteTask = (index: number) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (isConfirmed) {
      const updatedTasks = tasks.filter((_, i) => i !== index);
      localStorage.setItem("tasks", JSON.stringify(updatedTasks));
      setTasks(updatedTasks);
    }
  };

  const navigateTask = (index: number) => {
    navigate("/edit", {
      state: {
        task: tasks[index],
        index: index
      }
    });
  };




  return (<div><h1>Todo List
  </h1>

    <div style={{
      alignItems: "center",
      justifyContent: "center",
      display: "flex",

      gap: "10px",
    }}>

      <input style={{
        width: "300px",
        height: "20px",
      }} ref={inputRef} type="Text" placeholder="Enter your list details" value={task} onChange={(e) => setTask(e.target.value)} >

      </input>

      <button onClick={addTask} >add</button>
    </div>

    <ol>
      {tasks.map((item, index) => (
        <li key={index}>



          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              // width: "100%",
            }}
          >
            <span>{item}</span>

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <button onClick={() => navigateTask(index)}>
                Edit
              </button>

              <button onClick={() => deleteTask(index)}>
                Delete
              </button>
            </div>
          </div>



        </li>
      ))}
    </ol>

  </div >);

}

export default App;