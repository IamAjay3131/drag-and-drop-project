import React, { useState,useEffect } from "react";
import AddTask from "./addTask";
import { ITask } from "../models/IDrag&Drop";
import { IColumns } from "../models/IDrag&Drop";
import { v4 as uuidv4 } from 'uuid';
import {DragDropContext,Droppable,Draggable,DropResult} from "@hello-pangea/dnd";
import { getTask,saveTask} from "../utils/localStorage";
import { toast } from 'react-toastify';
import "../App.css";

const DragDrop: React.FC = () => {
const [columns, setColumns] = useState<IColumns>(() => {
  const tasks = getTask();

  return {
    todo: { columnName: "ToDo", task: tasks.filter(t => t.status === "todo") },
    inprogress: { columnName: "In-Progress", task: tasks.filter(t => t.status === "inprogress") },
    done: { columnName: "Done", task: tasks.filter(t => t.status === "done") }
  };
});

//save task to localstorage
  useEffect(() => {
  const allTasks = Object.values(columns).flatMap(col => col.task);
  if (allTasks.length > 0) {
    saveTask(allTasks);
  }
}, [columns]);



  // add a new task in todo column
  const addTaskInToDo = (value: Omit<ITask,"id"|"status">) => {
    const newTask:ITask={
      ...value,id:uuidv4(),
      status:"todo", 
    };
    setColumns((prev) => ({
      ...prev,
      todo:{
        ...prev.todo,
        task:[...prev.todo.task,newTask]
      }
    }));    
  };

//deleted each task 
  const handleDeleteTask = (columnId: string, taskId: string) => {
  setColumns((prev) => ({
    ...prev,
    [columnId]: {
      ...prev[columnId],
      task: prev[columnId].task.filter((t) => t.id !== taskId),
    },
    
  }));
   
  toast.info("Task deleted successfully", {
    position: "top-right",
    autoClose: 2000,
  });
};

//drag and drop all task from one to another column
  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;
    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    const sourceColumn = columns[source.droppableId];
    const destColumn = columns[destination.droppableId];
    const sourceItems = [...sourceColumn.task];
    const destItems = [...destColumn.task];
    const [removed] = sourceItems.splice(source.index, 1);

    if (source.droppableId === destination.droppableId) {
      sourceItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          task: sourceItems,
        },
      });
    } else {
      const updatedTask={...removed,status:destination.droppableId}
      destItems.splice(destination.index, 0, updatedTask);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          task: sourceItems,
        },
        [destination.droppableId]: {
          ...destColumn,
          task: destItems,
        },
      });
    }
  };

  return (
    <>
      <div className="container">
        <h2 className="text-center">Drag And Drop Application</h2>
        <AddTask onAddTask={addTaskInToDo} />
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="columns-container">
            {Object.entries(columns).map(([columnId, column]) => (
              <Droppable droppableId={columnId} key={columnId}>
              {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={`drag-column ${snapshot.isDraggingOver ? "dragging-over" : ""}`}
              >
                <h3>{column.columnName}</h3>
                {column.task.map((task, index) => (
                  <Draggable key={task.id} draggableId={task.id} index={index}>
                  {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className={`task-card ${snapshot.isDragging ? "dragging" : ""}`}
                  >
                  <div className="task-header">
                    <span className="task-name">{task.taskName}</span>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteTask(columnId, task.id)}
                    >
                      ×
                    </button>
                  </div>
                  <p className="task-desc">{task.description}</p>
                 <div className="task-date">
                    {task.date && `Created on: ${task.date}`}
                </div>

                </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    ))}
  </div>
</DragDropContext>
    </div>
    </>
  );
};

export default DragDrop;