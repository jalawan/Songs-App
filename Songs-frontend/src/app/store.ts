import  { configureStore } from '@reduxjs/toolkit';
import { songsApi } from '../features/SongsApi';


export const store = configureStore({
    reducer: {
        // Add the generated reducer as a specific top-level slice
        [songsApi.reducerPath]: songsApi.reducer,  
        //keeping your existing Sclice for any local state 
    },
    // Adding the api middleware enables caching, invalidation, polling,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(songsApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;