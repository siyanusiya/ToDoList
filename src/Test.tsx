/*import { useState, useRef } from "react";
import "./Test.css";


function Test() {
    const inputRef = useRef<HTMLInputElement>(null);
    const [task, setTask] = useState();
    const [tasks, setTasks] = useState<string[]>([]);

    const addTask = () => {
        if (task.trim() === "") return;
        setTasks([...tasks, task]);
        setTask("");

        inputRef.current?.focus();
    }



    return (<div><h1>To do List</h1>

        <div><input type="text" placeholder="enter the task" value={task} onChange={(e) => setTasks} ></input><button onClick={addTask}>Add</button></div>

        <ol> {tasks.map((item, index) => (<li><div><span>{item}</span> <button>Delete</button></div></li>))}</ol>


    </div >);
}



export default Test;*/