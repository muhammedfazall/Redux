import { createStore } from 'redux'

const initialState = {
    value: 0,
    logging: true
}

function reducer(prevState = initialState, action) {
  switch(action.type){
    case "increment":return {
      ...prevState,
      value : prevState.value + 1 
    };
    case "decrement":return {
      ...prevState,
      value: prevState.value-1
    }
    default:return prevState;
  }
    
}

const store = createStore(reducer)

const state = store.getState()

store.subscribe(()=>{
  console.log(store.getState());
  document.getElementById('count').innerText = store.getState().value;
  
})

document.getElementById('count').innerText = state.value;
document.getElementById('increment').onclick = ()=>{
  store.dispatch({
    type:"increment"
  })
}
document.getElementById('decrement').onclick = ()=>{
  store.dispatch({
    type:"decrement"
  })
}
console.log(state);