import  { configureStore } from '@reduxjs/toolkit';
import { songsApi } from '../features/SongsApi';
import moodchangerSlice from '../features/moodchangerSlice';
import counterReducer from '../features/counterSlice';


export const store = configureStore({
    reducer: {
        // Add the generated reducer as a specific top-level slice
        [songsApi.reducerPath]: songsApi.reducer,  
        //keeping your existing Sclice for any local state 

        counter: counterReducer,
        moodChanger: moodchangerSlice
    },
    // Adding the api middleware enables caching, invalidation, polling,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(songsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;