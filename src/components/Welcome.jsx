import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import FloatingHearts from "./FloatingHearts";

const Welcome = () => {
  const navigate = useNavigate();
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const moveButton = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 100 - 50;
    setPosition({ top: randomY, left: randomX });
  };

  return (
    <div className="welcome">
      <FloatingHearts />

      <div className="content-center">
        <div className="big-heart">❤️</div>

        <h1>Welcome Visu Kutty💕</h1>
        <h2>You are my husband & my world 🌍❤️</h2>

        <p className="question">Will you be my Valentine?</p>

        <div className="buttons">
          <button className="yes-btn" onClick={() => navigate("/valentine")}>
            Yes 💖
          </button>

          <button
            className="no-btn"
            onMouseEnter={moveButton}
            style={{
              transform: `translate(${position.left}px, ${position.top}px)`
            }}
          >
            No 😜
          </button>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
