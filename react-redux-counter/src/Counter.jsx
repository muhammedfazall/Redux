import { useDispatch, useSelector } from "react-redux";
import { increment,decrement,reset } from "./reduxtoolkit/countReducer";

export default function Counter() {
  const count = useSelector((state) => {
    return state.value;
  });

  const dispatch = useDispatch();

  return (
    <>
      <button

    onClick={()=>{
      dispatch(increment())
    }}
        // onClick={() => {
        //   dispatch({
        //     type: "increment",
        //   });
        // }}
      >
        INC
      </button>
      <span>{count}</span>
      <button

      onClick={()=>{
      dispatch(decrement())
    }}
        // onClick={() => {
        //   dispatch({
        //     type: "decrement",
        //   });
        // }}
      >
        DEC
      </button>
      <button 
      onClick={()=>{
        dispatch(reset())
      }}
      
      // onClick={()=>{
      //   dispatch({
      //       type:"reset"
      //   })
      // }}
      
      >RESET</button>
    </>
  );
}
