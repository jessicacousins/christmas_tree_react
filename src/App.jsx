import React from "react";
import ChristmasTree from "./components/ChristmasTree";
import Snowfall from "./components/Snowfall";

export default function App() {
  return (
    <div className="app-container">
      <Snowfall />
      <div className="tree-wrapper">
        <ChristmasTree />
      </div>
      <h1 className="title">Merry Christmas</h1>
    </div>
  );
}
