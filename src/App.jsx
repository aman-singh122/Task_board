import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Board from "./pages/Board";
import EditTask from "./pages/EditTask";
import Header from "./components/Header";

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/board" element={<Board />}>
          {/* nested routes example with Outlet inside Board if needed */}
        </Route>
        <Route path="/task/:taskId" element={<EditTask />} />
      </Routes>
    </>
  );
}
