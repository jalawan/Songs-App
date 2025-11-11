// import { createSlice,type PayloadAction } from '@reduxjs/toolkit';

// interface MoodChangerState {
//   mood: string;
// }
// const initialState: MoodChangerState = {
//   mood: 'happy😊',
// };
// const moodChangerSlice = createSlice({
//   name: 'moodChanger',
//   initialState,
//     reducers: {
//         happyMood: (state, action : PayloadAction<string>) => {
//             state.mood = action.payload;
//         },
//         exitedMood: (state, action : PayloadAction<string>) => {
//             state.mood = action.payload;
//         },
//         sadMood: (state, action : PayloadAction<string>) => {
//             state.mood = action.payload;
//         },
//         neutralMood: (state, action : PayloadAction<string>) => {
//             state.mood = action.payload;
//         },
//     }
// });