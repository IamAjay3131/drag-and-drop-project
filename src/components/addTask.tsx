import React, { useState } from "react";
import "../App.css";
import { ITask } from "../models/IDrag&Drop";
import { toast } from "react-toastify";

// Props interface: defines the shape of props passed to the component.
interface AddTaskProps {
  onAddTask: (task: Omit<ITask,"id"|"status">) => void;
}

const AddTask: React.FC<AddTaskProps> = ({ onAddTask }) => {
  // task: state holding input values; initialized empty per ITask structure
  const [task, setTask] = useState<ITask>({
    id:"",
    taskName:"",
    description:"",
    date:"",
    status:"",
  });

  const [submitted, setSubmitted] = useState(false);

  const {taskName, description, date} = task;

  /**
   * handleAdd
   * - Marks the form as submitted
   * - Validates that taskName, description, and date are all non-empty
   * - If validation passes:
   *    1. Calls onAddTask to notify parent with the task data
   *    2. Displays a success toast notification
   *    3. Resets form state and submitted flag
   */
  const handleAdd = () => {
    setSubmitted(true);
    const errorValidation = taskName.trim() !=="" && description !== "" && date !== "" ;
    if (!errorValidation) return;
    
    onAddTask({ taskName: taskName, description:description, date:date});
    
  toast.success("Task added successfully!", {
    position: "top-right",
    autoClose: 3000,
  });
    setTask({ id: "", taskName: "", description: "" , date:"", status:"" });
    setSubmitted(false);
  };

const nameError =  submitted && !taskName.trim();
const descriptionError =  submitted && !description;
const dateError = submitted && !date;

  return (
    <div className="input-area">
      <input
        type="text"
        className={`form-control ${nameError ? "error" : ""}`}
        placeholder="Add Task..."
        value={taskName}
        onChange={e => setTask({...task,taskName:e.target.value})}
        onKeyDown={e => {
          if (e.key === "Enter") handleAdd();
        }}
      />
      <textarea
      className={`form-control ${descriptionError ? "error" : ""}`}
    placeholder="Description"
    value={task.description}
    onChange={e => setTask({ ...task, description: e.target.value })}
     onKeyDown={e => {
          if (e.key === "Enter") handleAdd();
        }}
  />
  <input 
    type="date"
    className={`form-control ${dateError ? "error" : ""}`}
    value={task.date}
    onChange={e => setTask({...task, date: e.target.value})}
    onKeyDown={e => {
          if (e.key === "Enter") handleAdd();
        }}
    />
      <button className="btn btn-primary" onClick={handleAdd}>
        Add
      </button>
    </div>
  );
};

export default AddTask;