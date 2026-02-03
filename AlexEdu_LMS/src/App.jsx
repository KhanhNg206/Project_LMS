import React from "react";
import Sidebar from "./components/sidebar";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Sidebar />
      <div className="content">
        <h1>Nội dung chính</h1>
      </div>
    </div>
  );
}

export default App;
