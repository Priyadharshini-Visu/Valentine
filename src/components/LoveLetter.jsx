import React from "react";

const LoveLetter = ({ close }) => {
  return (
    <div className="letter-overlay">
      <div className="letter">
        <h2>To My Dearest Visu ❤️</h2>
        <p>
          From the day you came into my life,  
          everything became beautiful.  
          You are my happiness, my strength,  
          and my forever love.  
        </p>
        <p>Forever yours,</p>
        <h3>Priya 💕</h3>
        <button onClick={close}>Close 💌</button>
      </div>
    </div>
  );
};

export default LoveLetter;
