import React, { useState, useEffect } from "react";
import Square from "./components/Square";

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [score, setScore] = useState({ X: 0, O: 0 });

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = xIsNext ? "X" : "O";
    setBoard(newBoard);
    setXIsNext(!xIsNext);
  };

  useEffect(() => {
    const winPattern = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let pattern of winPattern) {
      const [a, b, c] = pattern;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        setWinner(board[a]);
        setScore((prev) => ({
          ...prev,
          [board[a]]: prev[board[a]] + 1,
        }));
        return;
      }
    }

    if (!board.includes(null) && !winner) {
      setWinner("Draw");
    }
  }, [board, winner]);

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setXIsNext(true);
  };

  return (
    <div
      style={{
        textAlign: "center",
        backgroundColor: "#000000", // Black background
        color: "#ffffff", // White text
        minHeight: "100vh",
        paddingTop: "50px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ color: "#f97316", marginBottom: "30px" }}>Tic Tac Toe</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 80px)",
          gap: "12px",
          justifyContent: "center",
          margin: "20px auto",
        }}
      >
        {board.map((value, index) => (
          <Square
            key={index}
            value={value}
            onClick={() => handleClick(index)}
            style={{
              backgroundColor: "#111111",
              color: value === "X" ? "#f97316" : "#ffffff",
              fontSize: "28px",
              fontWeight: "bold",
              border: "2px solid #f97316",
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          />
        ))}
      </div>

      {winner && (
        <h2 style={{ color: "#f97316", marginTop: "20px" }}>
          {winner === "Draw" ? "It's a Draw!" : `${winner} Wins!`}
        </h2>
      )}

      <button
        onClick={resetGame}
        style={{
          background: "linear-gradient(135deg, #111111, #1c1c1c)", // black gradient
          color: "#f97316",
          padding: "12px 28px",
          border: "2px solid #f97316",
          borderRadius: "30px",
          cursor: "pointer",
          fontSize: "17px",
          fontWeight: "600",
          letterSpacing: "0.5px",
          marginTop: "20px",
          boxShadow: "0 4px 10px rgba(0, 0, 0, 0.5)",
          transition: "all 0.3s ease",
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = "scale(1.05)";
          e.target.style.boxShadow = "0 6px 14px rgba(249, 115, 22, 0.5)";
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = "scale(1)";
          e.target.style.boxShadow = "0 4px 10px rgba(0, 0, 0, 0.5)";
        }}
        onMouseDown={(e) => {
          e.target.style.transform = "scale(0.97)";
        }}
        onMouseUp={(e) => {
          e.target.style.transform = "scale(1.05)";
        }}
      >
        🔄 Reset Game
      </button>

      <div style={{ marginTop: "20px", color: "#ffffff" }}>
        <p>
          Score - <span style={{ color: "#f97316" }}>X: {score.X}</span> |{" "}
          <span style={{ color: "#f97316" }}>O: {score.O}</span>
        </p>
      </div>
    </div>
  );
}

export default App;