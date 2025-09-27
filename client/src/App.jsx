import React from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import { Routes, Route, Link } from "react-router-dom";
import AuthPage from "./pages/AuthPage";
import MyListPage from "./pages/MyListPage";
import CreateTask from "./pages/CreateTask";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/list" element={<MyListPage />} />
        <Route path="/create" element={<CreateTask />} />
      </Routes>
    </>
  );
}

export default App;
