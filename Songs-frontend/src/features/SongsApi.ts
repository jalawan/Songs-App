import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

 export interface Song {
    song_id: number;
    song_name: string;
    release_date: string;
    is_listened: boolean;
    created_at: string;
}
export const songsApi = createApi({
    reducerPath: 'songsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/api/' }),
    tagTypes: ['Songs'],
    endpoints: (builder) => ({
        //get all songs
        getSongs: builder.query<Song[], void>({
            query: () => 'songs',
            providesTags: ['Songs'],
        }),
        //get a song by id
        getSongById: builder.query<Song, number>({
            query: (song_id) => `songs/${song_id}`,
            providesTags: ['Songs'],
        }),
        //add a new song
        addSong: builder.mutation<{ message: string }, Partial<Song>>({
            query: (newSong) => ({
                url: 'songs',
                method: 'POST',
                body: newSong,
            }),
            invalidatesTags: ['Songs'],
        }), 
        //update a song
        updateSong: builder.mutation<{ message: string }, Partial<Song> & Pick<Song, 'song_id'>>({
            query: ({ song_id, ...patch }) => ({
                url: `songs/${song_id}`,
                method: 'PUT',
                body: patch,
            }),
            invalidatesTags: ['Songs'],
        }),
        //delete a song 
        deleteSong: builder.mutation<{ message: string }, Pick<Song, 'song_id'>>({
            query: ({ song_id }) => ({
                url: `songs/${song_id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Songs'],
        }),
        // toggle is_listened status
        toggleListenedStatus: builder.mutation<{ message: string }, Pick<Song, 'song_id' | 'is_listened'>>({
            query: ({ song_id, is_listened }) => ({
                url: `songs/${song_id}/toggle-listened`,
                method: 'PATCH',
                body: { is_listened },
            }),
            invalidatesTags: ['Songs'],
        }),
        //

    }),
});
 // Export hooks for usage in functional components
export const {
    useGetSongsQuery,
    useGetSongByIdQuery,
    useAddSongMutation,
    useUpdateSongMutation,
    useDeleteSongMutation,
    useToggleListenedStatusMutation,
} = songsApi;