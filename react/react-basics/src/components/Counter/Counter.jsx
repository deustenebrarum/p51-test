import { useEffect, useRef, useState } from "react";

import "./Counter.css";

function Counter({ state }) {
  const [count, setCount] = useState(0);
  const [isFlashed, setFlashed] = useState(false);
  const flashTimeoutId = useRef(null);
  console.log(`render ${count} ${state}`);

  // useEffect(() => {
  //   setFlashed(true);

  //   const timeoutId = setTimeout(() => {
  //     setFlashed(false);
  //   }, 1000)

  //   return () => {
  //     clearTimeout(timeoutId);
  //   };
  // }, [count]);
  
  // чтобы удалялся таймаут после исчезновения
  useEffect(() => {
    return () => {
      clearTimeout(flashTimeoutId.current)
    }
  }, []);

  const increment = () => {
    setFlashed(() => true);
    setCount(() => count + 1);
    clearTimeout(flashTimeoutId.current);

    flashTimeoutId.current = setTimeout(() => {
      setFlashed(() => false);
    }, 2000)
  };

  return (
    <button
      type="button"
      className={`Counter ${isFlashed ? 'Counter_flashed' : ''}`}
      onClick={increment}
    >
      Count is {count}
    </button>
  );
}

export default Counter;
