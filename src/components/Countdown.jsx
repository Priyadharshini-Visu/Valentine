import React, { useEffect, useState } from "react";

const Countdown = () => {
  const weddingDate = new Date("2025-02-03"); // change date
  const [days, setDays] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const diff = now - weddingDate;
      setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return <p>💍 {days} Days with my Husband ❤️</p>;
};

export default Countdown;
