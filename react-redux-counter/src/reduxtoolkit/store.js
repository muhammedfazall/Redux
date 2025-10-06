import { configureStore } from "@reduxjs/toolkit";
import countReducer from './countReducer'

const store = configureStore({
    reducer:{
        value:countReducer
    }
});

export default store;