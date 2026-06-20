

import { useLocation } from "react-router-dom";
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";



function EditTask() {

    const inputRef = useRef<HTMLInputElement>(null);


    const location = useLocation();
    const navigate = useNavigate();


    const index = location.state?.index;


    const [task, setTask] = useState(
        location.state?.task || ""


    );

    useEffect(() => {
        inputRef.current?.focus();
    }, []);

    const updateTask = () => {
        const allTasks = JSON.parse(
            localStorage.getItem("tasks") || "[]"
        );

        allTasks[index] = task;

        localStorage.setItem(
            "tasks",
            JSON.stringify(allTasks)
        );

        // navigate("/");
        console.log(allTasks);
        alert("Task updated successfully!");

    };

    inputRef.current?.focus();
    return (
        <div>
            <h1>Edit Task</h1>

            <input
                ref={inputRef}
                type="text"
                value={task}
                onChange={(e) => setTask(e.target.value)}


                style={{ width: "300px", height: "20px" }}
            />

            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: "10px",
                    marginTop: "10px",
                }}
            >
                <button onClick={updateTask}>Update</button>
                <button onClick={() => navigate(-1)}>
                    view</button>
            </div>
        </div>
    );
}

export default EditTask;