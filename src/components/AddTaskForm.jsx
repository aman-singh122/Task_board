import React, { useState, forwardRef } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/tasksSlice";
import { nanoid } from "nanoid";

const AddTaskForm = forwardRef(function AddTaskForm(_, ref) {
  const [title, setTitle] = useState("");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newTask = { id: nanoid(), title: title.trim(), description: "", status: "todo" };
    dispatch(addTask(newTask));
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: 12 }}>
      <input ref={ref} value={title} onChange={e => setTitle(e.target.value)} placeholder="New task" />
      <button type="submit">Add</button>
    </form>
  );
});

export default AddTaskForm;
