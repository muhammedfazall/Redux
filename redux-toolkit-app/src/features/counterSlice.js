import {createSlice,createAsyncThunk} from '@reduxjs/toolkit'

// const counterSlice = createSlice({
//     name:"counter",
//     initialState:0,
//     reducers:{
//         increment:(state,action)=>{
//            return state +1
//         },
//         add:(state,action)=>{
//             return state + action.payload
//         }
//     }
// })

// export const {increment,add} = counterSlice.actions

// export default counterSlice.reducer;

export const fetch = createAsyncThunk('post/fetch',async ()=>{
    const response = await axios.get()
})