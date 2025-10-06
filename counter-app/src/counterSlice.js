import {createSlice} from '@reduxjs/toolkit';

const counterSlice = createSlice({
    name:'counter',
    initialState:0,
    reducers:{
        increment:(state,action)=>{
           return state + action.payload
        },
        decrement:(state,action)=>{
           return state - action.payload
        },
        multiply:(state,action)=>{
           return state * action.payload
        },
        divide:(state,action)=>{
           return state / action.payload
        },
    }
})

export const {increment,decrement,multiply,divide} = counterSlice.actions;

export default counterSlice.reducer;