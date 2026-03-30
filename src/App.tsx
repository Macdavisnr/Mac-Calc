import { useState } from "react";

export default function App() {
  const [display, setDisplay] = useState("0");

  const append = (value: string) => {
    if (display === "0") {
      setDisplay(value);
    } else {
      setDisplay(display + value);
    }
  };

  const clear = () => {
    setDisplay("0");
  };

  const deleteLast = () => {
    if (display.length === 1) {
      setDisplay("0");
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const calculate = () => {
    try {
      const expression = display
        .replace(/×/g, "*")
        .replace(/÷/g, "/")
        .replace(/−/g, "-");

      const result = Function(`return ${expression}`)();

      if (!isFinite(result)) {
        setDisplay("Error");
      } else {
        setDisplay(String(result));
      }
    } catch {
      setDisplay("Error");
    }
  };

  const add = (a: number, b: number) => a + b;
  const result = add(2, 3);
  console.log(result);

  const subtract = (a: number, b: number) => a - b;
  const resultSubtract = subtract(5, 2);
  console.log(resultSubtract);

  const multiply = (a: number, b: number) => a * b;
  const resultMultiply = multiply(4, 3);
  console.log(resultMultiply);

  const divide = (a: number, b: number) => {
    if (b === 0) throw new Error("Undefined");
    return a / b;
  };
  const resultDivide = divide(10, 2);
  console.log(resultDivide);

  const buttons: string[] = [
    "C",
    "⌫",
    "÷",
    "×",
    "7",
    "8",
    "9",
    "−",
    "4",
    "5",
    "6",
    "+",
    "1",
    "2",
    "3",
    "=",
    "0",
    ".",
    "",
    "",
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="bg-gray-900 p-4 rounded-3xl w-80 shadow-2xl">
        <div className="text-white text-right text-4xl p-4 mb-4 bg-black rounded-xl break-all">
          {display}
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn, index) => {
            if (!btn) return <div key={index} />;

            const isOperator = ["÷", "×", "−", "+", "="].includes(btn);

            return (
              <button
                key={index}
                onClick={() => {
                  if (btn === "C") clear();
                  else if (btn === "⌫") deleteLast();
                  else if (btn === "=") calculate();
                  else append(btn);
                }}
                className={`p-4 rounded-2xl text-xl font-semibold 
                ${isOperator ? "bg-orange-500 text-white" : "bg-gray-700 text-white"}
                hover:opacity-80 transition`}
              >
                {btn}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
