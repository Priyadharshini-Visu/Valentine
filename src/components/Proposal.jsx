import React, { useState } from "react";

const Proposal = () => {
  const [position, setPosition] = useState({ top: 0, left: 0 });

  const moveButton = () => {
    const randomX = Math.floor(Math.random() * 300);
    const randomY = Math.floor(Math.random() * 200);
    setPosition({ top: randomY, left: randomX });
  };

  return (
    <div className="proposal">
      <h2>Will you be my Valentine? 💕</h2>
      <div className="buttons">
        <button
          className="yes-btn"
          onClick={() => alert("Yayyyy ❤️ I love youuu 😍")}
        >
          Yes 💖
        </button>

        <button
          className="no-btn"
          onMouseEnter={moveButton}
          style={{ top: position.top, left: position.left }}
        >
          No 😜
        </button>
      </div>
    </div>
  );
};

export default Proposal;
