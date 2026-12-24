import React from "react";
import Button from "./Button";
import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Reusable Button Component</h1>
      <p>Click any button to see the popup!</p>

      <div className="button-group">
        <Button variant="primary">Green</Button>
        <Button variant="secondary">Yellow</Button>
        <Button variant="outline">Red</Button>
      </div>

      <footer className="footer">Made by Atul Sharma</footer>
    </div>
  );
}

export default App;
