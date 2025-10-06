import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { increment, decrement, multiply, divide } from "./counterSlice";

export default function Counter() {
  const count = useSelector((state) => state.counter);
  const dispatch = useDispatch();

  const [input, setInput] = useState(0);
  return (
    <div>
      <span style={{fontSize:"5rem"}}>{count}</span>
      <br />
      <input onChange={(e) => setInput(Number(e.target.value))} type="number" /><br/>
      <button
        onClick={() => {
          dispatch(increment(input));
        }}
      >
        Add
      </button>
      <button
        onClick={() => {
          dispatch(decrement(input));
        }}
      >
        Sub
      </button>
      <button
        onClick={() => {
          dispatch(multiply(input));
        }}
      >
        Mul
      </button>
      <button
        onClick={() => {
          dispatch(divide(input));
        }}
      >
        Div
      </button>
    </div>
  );
}
