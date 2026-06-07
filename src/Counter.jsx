import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? Number(savedCount) : 0;
  });

  const [step, setStep] = useState(1);

  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("darkMode");
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const [history, setHistory] = useState([]);

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "+") increment();
      if (e.key === "-") decrement();
      if (e.key.toLowerCase() === "r") reset();
    };

    window.addEventListener("keydown", handleKeyPress);

    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  });

  const increment = () => {
    const newCount = count + step;
    setCount(newCount);
    setHistory((prev) => [
      `Incremented by ${step} → ${newCount}`,
      ...prev,
    ]);
  };

  const decrement = () => {
    const newCount = count - step;
    setCount(newCount);
    setHistory((prev) => [
      `Decremented by ${step} → ${newCount}`,
      ...prev,
    ]);
  };

  const reset = () => {
    setCount(0);
    setHistory((prev) => ["Reset to 0", ...prev]);
  };
  const today = new Date();

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <div className="counter-card">
        <div className="header">
           
          < marquee 
            direction="right" scrollamount="5">
          <h1>🚀 Smart Counter</h1>
 <h5> Today is {today.toDateString()} 
         at {today.toLocaleTimeString()} !!</h5>
              </marquee>
              
          <button
            className="theme-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
          
        </div>

        <div className="counter-value">{count}</div>

        <div className="step-container">
          <label>Step:</label>

          <input
            type="number"
            min="0"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
          />
        </div>

        <div className="buttons">
          <button className="plus" onClick={increment}>
            +
          </button>

          <button className="minus" onClick={decrement}>
            -
          </button>

          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>

        <div className="shortcut">
          <p>⌨️ + = Increment</p>
          <p>⌨️ - = Decrement</p>
          <p>⌨️ R = Reset</p>
        </div>

        <div className="history">
          <h3>Recent Activity</h3>

          {history.length === 0 ? (
            <p>No actions yet.</p>
          ) : (
            <ul>
              {history.slice(0, 5).map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          )}
        </div>
        <p className="foot">&copy; <b> 2026 Alemayehu Getnet</b>.
         All rights reserved.</p>
      </div>
      
    </div>
  );
}

export default Counter;