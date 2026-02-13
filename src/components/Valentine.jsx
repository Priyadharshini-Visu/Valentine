import React, { useEffect, useState } from "react";
import FloatingHearts from "./FloatingHearts";
import img1 from "../assets/images/img1.JPG";
import img2 from "../assets/images/img2.JPG";
import img3 from "../assets/images/img3.JPG";
import img4 from "../assets/images/img4.jpg";
import img5 from "../assets/images/img5.jpg";
import img6 from "../assets/images/img6.jpg";
import img7 from "../assets/images/img7.jpg";
import img8 from "../assets/images/img8.jpeg";
import img9 from "../assets/images/img9.jpeg";
import img10 from "../assets/images/img10.jpeg";
import img11 from "../assets/images/img11.jpeg";
import img12 from "../assets/images/img12.jpeg";
import img13 from "../assets/images/img13.jpeg";
import img14 from "../assets/images/img14.jpeg";
import img15 from "../assets/images/img15.jpeg";
import img16 from "../assets/images/img16.jpeg";
import img17 from "../assets/images/img17.jpeg";
import img18 from "../assets/images/img18.jpeg";
import img19 from "../assets/images/img19.jpeg";
import img20 from "../assets/images/img20.jpeg";
import img21 from "../assets/images/img21.jpeg";
import img22 from "../assets/images/img22.jpeg";
import img23 from "../assets/images/img23.jpeg";
import img24 from "../assets/images/img24.jpeg";
import img25 from "../assets/images/img25.jpeg";

import yaanji from "../assets/yaanji.mpeg";
import Countdown from "./Countdown";
import LoveLetter from "./LoveLetter";

const images = [
  img12,
  img8,
  img9,
  img10,
  img1,
  img2,
  img3,
  img11,
  img4,
  img5,
  img6,
  img7,
  img16,
  img19,
  img14,
  img23,
  img18,
  img24,
  img25,
  img21,
  img20,
  img13,
  img22,
  img17,
  img15,
];

const gallery = [
  {
    img: img12,
    message: "The day my heart chose you ❤️",
  },
  {
    img: img8,
    message: "My forever smile 😍",
  },
  {
    img: img3,
    message: "With you, everything is magical ✨",
  },
];

const Valentine = () => {
  const [index, setIndex] = useState(0);
  const [showLetter, setShowLetter] = useState(false);
  const [play, setPlay] = useState(true);

  const messages = [
    "The day my heart chose you ❤️",
    "Our first meet when I made the trouble to you😁",
    "That day i never forget when you trying to make me smile and trying to take a selfie as a fiance.😌",
    "that final decision we changed our ring with love and secrtly talking and i accepted yes to be with you forever with love😇",
    "My forever smile 😍",
    "With you, everything is magical ✨",
    "Our beautiful journey started here when you tie the yellow rope💕",
    "Our first travel in your car for a devotional thing🙂‍↔️",
    "My favorite memory 💌",
    "Together forever 💍",
    "You are my happiness 🌸",
    "Endless love ❤️",
    "You are the best thing that's ever been mine.🥰",
    "Our first outing for that tower park😅",
    "Our first visit to the marina beach🏖️",
    "Making crazy time with you with mirror selfie🤳",
    "I forced you to make a trip for Thiruthani temple with family😌",
    "My birthday you made me surprised🤩",
    "And this is only your plan to visit Palani not mine and after some days we did something crazy on that day😂",
    "Unfortunatly we didn't plan to wear the matching dress but it happend😉",
    "Our diwali without crackers, family and traditional sweets for our baby👶",
    "Our first train trip to celebrate the vasu mama marriage🥰",
    "that mirror selfie is telling some cuteness after we reach to our home.",
    "Crazy time with you😁",
    "Someone who loves us took this image for that lovely pose bcz of that Royal Enfield🏍️",

  ];
  

  const [currentPage, setCurrentPage] = useState(0); 
  const nextPage = () => { if (currentPage < images.length - 1) { setCurrentPage(currentPage + 1); } }; 
  const prevPage = () => { if (currentPage > 0) { setCurrentPage(currentPage - 1); } };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prev) => {
        if (prev < images.length) {
          return prev + 1;
        } else {
          return 0; // restart book
        }
      });
    }, 6000); // 3 seconds per page
  
    return () => clearInterval(interval);
  }, []);

  

  return (
    <div className="valentine">
      <FloatingHearts />
      <audio src={yaanji} autoPlay loop muted={!play} />
      <button className="music-btn" onClick={() => setPlay(!play)}>
        {play ? "🔊" : "🔇"}
      </button>
      <div className="content-center">
        <h1 className="title">Happy Valentine's Day ❤️</h1>
        <Countdown />
        

        
        <button className="nav-btn" onClick={prevPage}>⬅</button>
<div className="flip-book-container">

  <div className="book">
    {images.map((img, i) => (
      <div
        key={i}
        className={`paper ${i < currentPage ? "flipped" : ""}`}
        style={{ zIndex: images.length - i }}
      >
        <div className="front">
          <div className="front-content">
            <img src={img} alt="memory" />
            <h3>{messages[i % messages.length]}</h3>
          </div>
        </div>

        {/* <div className="back">
          <div className="back-content">
             <h2>Our Beautiful Memory ❤️</h2> 
          </div>
        </div> */}
      </div>
    ))}
  </div>

  <button className="nav-btn" onClick={nextPage}>➡</button>
</div>



        <button onClick={() => setShowLetter(true)} className="love-btn">
          Open Love Letter 💌
        </button>

        {showLetter && <LoveLetter close={() => setShowLetter(false)} />}
      </div>
    </div>
  );
};

export default Valentine;
