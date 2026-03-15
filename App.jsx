import { useState } from "react";
import { evaluate } from "mathjs";
import Display from "./components/Display";
import Keypad from "./components/Keypad";

function App() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");

  const handleClick = (value) => {
    if (value === "C") {
      setExpression("");
      setResult("0");
      return;
    }

    if (value === "=") {
      try {
        const evalResult = evaluate(expression);
        setResult(evalResult);
      } catch {
        setResult("Error");
        }
      return;
    }

    const newExpression = expression + value;
    setExpression(newExpression);
  };

  return (
    <div className="app">
      <div className="calculator">
        <Display expression={expression} result={result} />
        <Keypad onClick={handleClick} />
      </div>
    </div>
);
}

export default App;