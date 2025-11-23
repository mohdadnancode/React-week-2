import React, { useEffect, useState } from "react";
import "./DigitalClock.css";

function DigitalClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => {
        setTime(new Date());
    }, 1000);

    return () => {
        clearInterval(intervalId);
    }
  }, []);

  function formatTime(){
    let hr = time.getHours();
    const min = time.getMinutes();
    const sec = time.getSeconds();
    const meridiem = hr >= 12? "PM" : "AM"

    hr = hr % 12 || 12;

    return `${padZero(hr)}:${padZero(min)}:${padZero(sec)} ${meridiem}`
  }
  function padZero(num){
    return (num < 10 ? "0" : "") + num
  }

  return (
    <div className="container">
      <div className="clock">
        <span>{formatTime()}</span>
      </div>
    </div>
  );
}

export default DigitalClock;
