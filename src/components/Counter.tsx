import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  increment,
  decrement,
  incrementByAmount,
  incrementAsync,
  reset,
} from "../state/counter/counterSlice";
import type { RootState, AppDispatch } from "../state/store";

const Counter = () => {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();

  const [asyncAmount, setAsyncAmount] = useState(5);
  const [loading, setLoading] = useState(false);

  const handleAsync = async () => {
    setLoading(true);
    await dispatch(incrementAsync(asyncAmount));
    setLoading(false);
  };

  return (
    <div className="counter-container">
      <p className="counter-value">Count: {count}</p>

      <div className="button-group">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
        <button onClick={() => dispatch(incrementByAmount(10))}>
          Increment By 10
        </button>
        <button className="reset" onClick={() => dispatch(reset())}>
          Reset
        </button>
      </div>

      <div className="async-group">
        <input
          type="number"
          value={asyncAmount}
          onChange={(e) => setAsyncAmount(Number(e.target.value))}
        />
        <button onClick={handleAsync} disabled={loading}>
          {loading ? "Loading..." : "Increment Async"}
        </button>
      </div>
    </div>
  );
};

export default Counter;
