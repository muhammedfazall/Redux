import {createStore} from 'redux';

const initialState = {
    value:0
}

function reducer(prevState = initialState,action){
    switch(action.type){
        case "increment": 
        return{
            ...prevState,
            value:prevState.value+1
        };
        case "decrement":
            return {
                ...prevState,
                value:prevState.value-1
            };
        case "reset":
            return {
                ...prevState,
                value:0
            }
        default:return prevState
    }
}

const store = createStore(reducer)

export default store