import React, { useState } from "react";
import "../index.css";

const Counter = () => {
  const [count, setCount] = useState(0);
  return (
    <div className="counter">
      <h2>Counter Value: {count}</h2>
      <button className="counterBtn"onClick={() => setCount(count + 1)}>Increment</button>
      <button className="counterBtn"
        onClick={() => {
          if (count > 0) {
            setCount(count - 1);
          } else {
            alert("Count cannot be negative");
          }
        }}
      >
        Decrement
      </button>
      <button className="counterBtn" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
};
export default Counter;
