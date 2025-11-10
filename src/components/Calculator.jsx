import Button from "./CalculatorButton";
import { useState } from "react";

const Calculator = () => {
  const [value, setValue] = useState("");
  const handleClick = (val) => {
    if (val === "C") {
      setValue("");
    } else if (val === "=") {
      try {
        const expression = value.replace("X", "*").replace("÷", "/");
        setValue(eval(expression).toString());
      } catch {
        setValue("Error");
      }
    } else {
      setValue(value + val);
    }
  };
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen p-30">
        <div className="w-full md:w-1/3 bg-black p-6 rounded-xl border-2">
          <div className="w-full p-4 bg-gray-500 border-2 rounded">
            {value || 0}
          </div>
          <div className="grid gap-1 grid-cols-4 w-full pt-3">
            {[
              "C",
              "÷",
              "X",
              "+",
              "7",
              "8",
              "9",
              "-",
              "4",
              "5",
              "6",
              "=",
              "1",
              "2",
              "3",
              "0",
            ].map((btn) => (
              <Button
                key={btn}
                value={btn}
                color={
                  ["C", "÷", "X", "+", "-", "="].includes(btn)
                    ? "bg-orange-400"
                    : ""
                }
                onClick={handleClick}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
export default Calculator;
