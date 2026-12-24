
import React from "react";
import "./Button.css";

function Button({ children, variant = "primary" }) {
  const handleClick = () => {
    alert(`I am ${variant.charAt(0).toUpperCase() + variant.slice(1)} Button!`);
  };

  return (
    <button
      className={`btn ${variant}`}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}

export default Button;
