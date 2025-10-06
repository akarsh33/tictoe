import React from "react";

function Square({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: "80px",
        height: "80px",
        fontSize: "30px",
        backgroundColor: "#282c34",
        color: "#61dafb",
        border: "2px solid #61dafb",
        borderRadius: "10px",
        cursor: "pointer",
      }}
    >
      {value}
    </button>
  );
}

export default Square;