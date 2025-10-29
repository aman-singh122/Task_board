import React, { useMemo } from "react";

export default function TaskCard({ task, onMove, onDelete, onEdit }) {
  // compute allowed moves
  const moves = useMemo(() => {
    if (task.status === "todo") return ["inprogress", "done"];
    if (task.status === "inprogress") return ["todo", "done"];
    return ["todo", "inprogress"];
  }, [task.status]);

  return (
    <div style={{ border: "1px solid #ccc", padding: 8, marginBottom: 8 }}>
      <h4>{task.title}</h4>
      <div style={{ display: "flex", gap: 8 }}>
        {moves.map(m => (
          <button key={m} onClick={() => onMove(task.id, m)}>Move to {m}</button>
        ))}
        <button onClick={() => onEdit(task.id)}>Edit</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>
    </div>
  );
}
