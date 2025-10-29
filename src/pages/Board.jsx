import React, { useEffect, useMemo, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, addTask, moveTask, deleteTask } from "../store/tasksSlice";
import TaskCard from "../components/TaskCard";
import AddTaskForm from "../components/AddTaskForm";
import { useNavigate } from "react-router-dom";

export default function Board() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error } = useSelector(s => s.tasks);

  // Fetch tasks on mount
  useEffect(() => {
    if (status === "idle") dispatch(fetchTasks());
  }, [dispatch, status]);

  // useMemo to compute columns
  const columns = useMemo(() => {
    return {
      todo: items.filter(t => t.status === "todo"),
      inprogress: items.filter(t => t.status === "inprogress"),
      done: items.filter(t => t.status === "done")
    };
  }, [items]);

  // useCallback handlers to avoid re-creation
  const handleMove = useCallback((id, newStatus) => {
    dispatch(moveTask({ id, newStatus }));
  }, [dispatch]);

  const handleDelete = useCallback((id) => {
    dispatch(deleteTask(id));
  }, [dispatch]);

  const firstAddRef = useRef(); // e.g., focus input after mount

  useEffect(() => {
    if (firstAddRef.current) firstAddRef.current.focus();
  }, []);

  if (status === "loading") return <div>Loading tasks...</div>;
  if (status === "failed") return <div>Error: {error}</div>;

  return (
    <div style={{ display: "flex", gap: 16, padding: 20 }}>
      <div style={{ flex: 1 }}>
        <h2>To Do</h2>
        <AddTaskForm ref={firstAddRef} />
        {columns.todo.map(t => (
          <TaskCard key={t.id} task={t} onMove={handleMove} onDelete={handleDelete} onEdit={() => navigate(`/task/${t.id}`)} />
        ))}
      </div>

      <div style={{ flex: 1 }}>
        <h2>In Progress</h2>
        {columns.inprogress.map(t => (
          <TaskCard key={t.id} task={t} onMove={handleMove} onDelete={handleDelete} onEdit={() => navigate(`/task/${t.id}`)} />
        ))}
      </div>

      <div style={{ flex: 1 }}>
        <h2>Done</h2>
        {columns.done.map(t => (
          <TaskCard key={t.id} task={t} onMove={handleMove} onDelete={handleDelete} onEdit={() => navigate(`/task/${t.id}`)} />
        ))}
      </div>
    </div>
  );
}
