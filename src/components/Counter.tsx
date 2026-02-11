"use client";

import { decrement, increamentByAmount, increment } from "@/redux/counterSlice";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { useState } from "react";

export default function Counter() {
  const count = useAppSelector((state) => state.counter.value);
  const [value, setValue] = useState(0);
  const dispatch = useAppDispatch();
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <h2 className="counter-title">Count: {count}</h2>

      <div className="btn-group" style={{ display: "flex", gap: "10px" }}>
        <button
          className="counter-btn increment"
          onClick={() => dispatch(increment())}
          style={{ backgroundColor: "green", padding: 10 }}
        >
          +
        </button>

        <button
          className="counter-btn decrement"
          onClick={() => dispatch(decrement())}
          style={{ backgroundColor: "red", padding: 10 }}
        >
          -
        </button>

        <input
          type="number"
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
        />
        <button onClick={() => dispatch(increamentByAmount(value))}>
          Increament By Amount
        </button>
      </div>
    </div>
  );
}
