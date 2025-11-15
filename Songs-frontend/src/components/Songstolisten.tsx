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
      <div
          style={{
            width: "100%",
            margin: "0 auto",
            padding: "0",
            fontFamily: "Arial, sans-serif",
            minHeight: "100vh",
            background: "#f2f7ff",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingTop: "20px",
            paddingBottom: "40px",
          }}
        >
          <div
            style={{
              width: "95%",
              maxWidth: "600px", 
              background: "white",
              padding: "20px",
              borderRadius: "16px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <h1
              style={{
                textAlign: "center",
                color: "#004e92",
                marginBottom: "20px",
              }}
            >
              🎵 Songs To Listen
            </h1>

            {/* Add Song Form */}
            <form
              onSubmit={handleSubmit(handleAddSong)}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "12px",
                width: "100%",
              }}
            >
              <input
                {...register("song_name", { required: "Song name is required" })}
                placeholder="Enter song name"
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  fontSize: "16px",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              />
              {errors.song_name && (
                <p style={{ color: "red", fontSize: "14px" }}>{errors.song_name.message}</p>
              )}

              <input
                {...register("release_date", { required: "Release date is required" })}
                type="date"
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  border: "1px solid #ccc",
                  fontSize: "16px",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              />
              {errors.release_date && (
                <p style={{ color: "red", fontSize: "14px" }}>{errors.release_date.message}</p>
              )}

              <button
                type="submit"
                disabled={isAdding}
                style={{
                  padding: "12px",
                  borderRadius: "8px",
                  background: isAdding ? "#7da7ff" : "#004e92",
                  color: "white",
                  fontSize: "16px",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: "bold",
                  width: "100%",
                }}
              >
                {isAdding ? "Adding..." : "Add Song"}
              </button>
            </form>

            {/* Song List */}
            <div style={{ marginTop: "30px", width: "100%" }}>
              {isLoading ? (
                <p style={{ textAlign: "center" }}>⏳ Loading songs...</p>
              ) : error ? (
                <p style={{ textAlign: "center", color: "red" }}>Error loading songs</p>
              ) : songs?.length === 0 ? (
                <p style={{ textAlign: "center", color: "#777" }}>
                  No songs yet — add your first song 🎶
                </p>
              ) : (
                songs?.map((song) => (
                  <div
                    key={song.song_id}
                    style={{
                      border: "1px solid #e0e0e0",
                      padding: "16px",
                      marginBottom: "15px",
                      borderRadius: "12px",
                      background: "#fafcff",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                      width: "100%",
                      boxSizing: "border-box",
                    }}
                  >
                    <h3 style={{ marginBottom: "8px", color: "#003b6f" }}>
                      {song.song_name}
                    </h3>
                    <p style={{ margin: "6px 0", color: "#555" }}>
                      📅 Release Date: {song.release_date}
                    </p>
                    <p style={{ margin: "6px 0", color: "#555" }}>
                      🎧 Listened:{" "}
                      <b style={{ color: song.is_listened ? "green" : "red" }}>
                        {song.is_listened ? "Yes" : "No"}
                      </b>
                    </p>

                    {/* Buttons become stacked on mobile */}
                    <div
                      style={{
                        display: "flex",
                        flexDirection: window.innerWidth < 500 ? "column" : "row",
                        gap: "10px",
                        marginTop: "12px",
                      }}
                    >
                      <button
                        onClick={() => handleToggleListened(song.song_id, song.is_listened)}
                        disabled={isToggling}
                        style={{
                          flex: 1,
                          padding: "10px",
                          borderRadius: "8px",
                          border: "none",
                          cursor: "pointer",
                          color: "white",
                          background: song.is_listened ? "#ff9800" : "#008000",
                          fontWeight: "bold",
                        }}
                      >
                        {isToggling
                          ? "Updating..."
                          : song.is_listened
                          ? "Mark Unlistened"
                          : "Mark Listened"}
                      </button>

                      <button
                        onClick={() => handleDeleteSong(song.song_id)}
                        disabled={isDeleting}
                        style={{
                          flex: 1,
                          padding: "10px",
                          borderRadius: "8px",
                          border: "none",
                          cursor: "pointer",
                          color: "white",
                          background: "#d32f2f",
                          fontWeight: "bold",
                        }}
                      >
                        {isDeleting ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
      </div>



    );
};
export default Songstolisten;
                