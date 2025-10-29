import React from "react";
import { Link } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";


export default function Header() {
  const { theme, toggle } = useTheme();
  return (
    <header style={{
      padding: "8px 16px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: "1px solid #ddd"
    }}>
      <div>
        <Link to="/">Home</Link>{" | "}<Link to="/board">Board</Link>
      </div>
      <div>
        <button onClick={toggle}>Theme: {theme}</button>
      </div>
    </header>
  );
}
