import React from "react";
import Grid from "./components/Grid";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="title">⚡ Bouncing Wave Grid ⚡</h1>
      <Grid rows={15} cols={20} />
    </div>
  );
}

export default App;
