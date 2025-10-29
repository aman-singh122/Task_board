import React, { useState, useRef, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { updateTask } from "../store/tasksSlice";

export default function EditTask() {
  const { taskId } = useParams();
  const task = useSelector(s => s.tasks.items.find(t => t.id === taskId));
  const [title, setTitle] = useState(task?.title ?? "");
  const [desc, setDesc] = useState(task?.description ?? "");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const inputRef = useRef();

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDesc(task.description);
    }
  }, [taskId, task]);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  if (!task) return <div>Task not found</div>;

  const save = () => {
    dispatch(updateTask({ ...task, title, description: desc }));
    navigate("/board");
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Edit Task</h2>
      <input ref={inputRef} value={title} onChange={e => setTitle(e.target.value)} />
      <textarea value={desc} onChange={e => setDesc(e.target.value)} />
      <div>
        <button onClick={save}>Save</button>
        <button onClick={() => navigate("/board")}>Cancel</button>
      </div>
    </div>
  );
}
