import {useSelector, useDispatch} from 'react-redux'
import { useState } from 'react';
import { increment,add } from './features/counterSlice';

export default function Counter() {

    const count = useSelector(state => state.counter)

    const dispatch = useDispatch();

    const [input,setInput] = useState(0)


  return (
    <>
    <div>Counter</div>
    <span>{count}</span>
    <button onClick={()=>{
        dispatch(increment())
    }}>Increment</button>
    <input onChange={(e)=> setInput(Number(e.target.value))} type='number'/>
    <button onClick={()=>{
        dispatch(add(input))
    }}>Add</button>
    </>
  )
}
