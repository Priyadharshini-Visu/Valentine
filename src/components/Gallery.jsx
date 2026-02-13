import React from "react";

const Gallery = () => {
  return (
    <div className="gallery">
      <div className="card">
        <img src="https://picsum.photos/300/200?1" alt="" />
      </div>
      <div className="card">
        <img src="https://picsum.photos/300/200?2" alt="" />
      </div>
      <div className="card">
        <img src="https://picsum.photos/300/200?3" alt="" />
      </div>
    </div>
  );
};

export default Gallery;
