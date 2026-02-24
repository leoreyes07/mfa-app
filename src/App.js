import React from "react";
import { UseState } from './UseState';
import { UseReducer } from './UseReducer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <UseState name="Use State"/>
      </div>

      <div className="card">
        <UseReducer name="Use Reducer"/>
      </div>
    </div>
  );
}
export default App;
