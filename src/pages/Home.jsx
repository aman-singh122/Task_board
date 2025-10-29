import React from "react";
import { Link } from "react-router-dom";
import LiveClock from "../components/LiveClock";


export default function Home() {
  return (
    <main style={{ padding: 20 }}>
      <h1>Welcome to TaskBoard</h1>
      <p>Practice React hooks, Redux, routing and async operations.</p>
      <LiveClock />
      <p><Link to="/board">Go to board →</Link></p>
    </main>
  );
}
