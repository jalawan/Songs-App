// import { createSlice, type PayloadAction } from '@reduxjs/toolkit';


// interface ConterState {
//     value : number
// }

// const initialState: ConterState = {
//     value : 0
// };
//  //The createSlice function generates action creators and action types that correspond to the reducers and state.
// const counterSlice = createSlice({
//     name: "counter",
//     initialState,
//     reducers: {
//         increment: (state) => {
//             state.value += 1;
//         },
//         decrement: (state) => {
//             state.value -= 1;
//         },
//         incrementByAmount: (state, action: PayloadAction<number>) => {
//             state.value += action.payload;
//         }
//     }
// }); 
//  export const { increment, decrement, incrementByAmount } = counterSlice.actions;

//  export default counterSlice.reducer;