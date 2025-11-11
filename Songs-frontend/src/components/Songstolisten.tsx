import * as SongsApi from '../features/SongsApi';
import{ useForm ,type SubmitHandler} from 'react-hook-form';


interface IForminput {
    song_name: string;
    release_date: string;
}

const Songstolisten = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm<IForminput>();
      
    //rtkquery hooks
    const { data: songs, error, isLoading, refetch } = SongsApi.useGetSongsQuery();
    const [addSong, { isLoading: isAdding }] = SongsApi.useAddSongMutation();
    const [deleteSong, { isLoading: isDeleting }] = SongsApi.useDeleteSongMutation();
    const [toggleListenedStatus, { isLoading: isToggling }] = SongsApi.useToggleListenedStatusMutation();

    const handleAddSong: SubmitHandler<IForminput> = async (data) => {
        try { 
          console.log(data);
          const response = await addSong(data).unwrap();
          alert(response.message);
          reset();
        } catch (err) {
          console.error('Failed to add song: ', err);
          alert('Failed to add song');
        }
    };
    const handleDeleteSong = async (song_id: number) => {
        if (window.confirm('Are you sure you want to delete this song?')) {
            try {
                const response = await deleteSong({ song_id }).unwrap();
                alert(response.message);
            } catch (err) {
                console.error('Failed to delete song: ', err);
                alert('Failed to delete song');
            } 
        }
    };
    const handleToggleListened = async (song_id: number, is_listened: boolean) => {
        try {
            const response = await toggleListenedStatus({ song_id, is_listened: !is_listened }).unwrap(); 
            alert(response.message);
        } catch (err) {
            console.error('Failed to toggle listened status: ', err);
            alert('Failed to toggle listened status');
        } 
    };
    return (
      <div style={{
        //background:'white',
        width:'1300px',
        margin:'0',
        padding:'0',
        fontFamily:'Arial, sans-serif',
        minHeight:'100vh',
        justifyContent:'center',
        alignItems:'center'
      }}>
        <div style={{
          padding:'5px',
          background:'lightblue',
          textAlign:'center'
        }}>
            <h1>Songs to Listen</h1>
            <form onSubmit={handleSubmit(handleAddSong)}>
                <input
                    {...register('song_name', { required: 'Song name is required' })}
                    placeholder="Song Name"
                />
                {errors.song_name && <p>{errors.song_name.message}</p>}
                <input
                    {...register('release_date', { required: 'Release date is required' })}
                    type="date"
                    placeholder="Release Date"
                />
                {errors.release_date && <p>{errors.release_date.message}</p>}
                <button type="submit" disabled={isAdding}>
                    {isAdding ? 'Adding...' : 'Add Song'}
                </button> 
            </form>

            {/* Song List */}
            <div>
            {isLoading ? (
                <p>Loading songs...</p>
            ) : error ? (
                <p>Error loading songs</p>
            ) : ( 
              songs?.length === 0 ? (
                <p>No songs available. Please add some songs.</p>
              ) : (
                songs?.map((song) => (
                  <div key ={song.song_id} style={{border:'1px solid gray', margin:'10px', padding:'10px'}}>
                    <h3>{song.song_name}</h3>
                    <p>Release Date: {song.release_date}</p>
                    <p>Listened: {song.is_listened ? 'Yes' : 'No'}</p>
                    <button 
                      onClick={() => handleToggleListened(song.song_id, song.is_listened)}
                      disabled={isToggling}
                    >
                      {isToggling ? 'Updating...' : song.is_listened ? 'Mark as Unlistened' : 'Mark as Listened'}
                    </button>
                    <button 
                      onClick={() => handleDeleteSong(song.song_id)}
                      disabled={isDeleting}
                    >
                      {isDeleting ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                ))
              )
            )}
            </div>
        </div>
    </div>
    );
};
export default Songstolisten;
                