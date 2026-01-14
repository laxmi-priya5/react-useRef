import { useState, useRef } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null); // store interval ID

  const start = () => {
    if (timerRef.current !== null) return; // already running
    timerRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    console.log(timerRef.current)
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>{time} sec</h1>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Stopwatch;