import  {Provider} from 'react-redux'
import { store } from './app/store'
import Songstolisten from './components/Songstolisten'
import MoodChanger from './components/moodChanger'
import Counter from './components/Counter'


function App() {
  return (
    <Provider store={store}>
      <Songstolisten />
      <MoodChanger/>
      <hr/>
      <Counter/>
    </Provider>
  )
}

export default App








// import { useState, useEffect } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// import './App.css'
// import SongCard from './components/Songstolisten'
// import { useForm, type SubmitHandler } from "react-hook-form";
// import axios from 'axios';

// interface Songstolisten {
//   song_id: number
//   song_name: string
//   release_date: string
//   is_listened: boolean
//   created_at: string
// }
// const Songstolisten:Songstolisten[] = [
//   // {
//   //   song_id: 1,
//   //   song_name: "Mapenzi Ya Mungu",
//   //   release_date: "2010-07-16",
//   //   is_listened: true,
//   //   created_at: "2024-06-01T12:00:00Z"
//   // },
//   // {
//   //   song_id: 2,
//   //   song_name: "Only God",
//   //   release_date: "1999-03-31",
//   //   is_listened: false,
//   //   created_at: "2024-06-02T15:30:00Z"
//   // }
// ]
// function App() {
//   const [Songs, setSongs] = useState<Songstolisten[]>([]);
//   const [loading, setLoading] = useState<boolean>(false);
//   const [adding, setAdding] = useState<boolean>(false);
//   const [deleting, setDeleting] = useState<boolean>(false);


//   const {register, handleSubmit, reset ,formState: { errors }} = useForm<Songstolisten>();
//   //add song function
//   const onSubmit : SubmitHandler<Songstolisten> = async (data) => {
//     try {
//       setAdding(true);
//       const response = await axios.post('http://localhost:3001/api/songs',data); 
//       alert(response.data.message);
//       fetchSongs(); // Refresh the movie list after adding a new movie
//       reset(); // Clear the form
//     } catch (error) {
//       console.error('Error adding movie:', error);
//     } finally {
//       setAdding(false);
//     }
//   };
//   // delete song function
//   const deleteSong = async (song_id: number) => {
//     try {
//       setLoading(true);
//       const response = await axios.delete(`http://localhost:3001/api/songs/${song_id}`);
//       alert(response.data.message);
//       fetchSongs(); // Refresh the movie list after deletion
//     } catch (error) {
//       console.error('Error deleting movie:', error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   //fetch songs function
//   const fetchSongs = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get<Songstolisten[]>('http://localhost:3001/api/songs');
//       setSongs(response.data);
//     } catch (error) {
//       console.error('Error fetching songs:', error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   // toggle listened status function
//   const toggleListenedStatus = async (song_id: number, is_listened: boolean) => {
//     try {
//       setLoading(true);
//       const response = await axios.patch(`http://localhost:3001/api/songs/${song_id}/toggle-listened`, {
//         is_listened: !is_listened,
//       });
//       alert(response.data.message);
//       fetchSongs(); // Refresh the movie list after updating status
//     } catch (error) {
//       console.error('Error updating listened status:', error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   // Fetch songs on component mount
//   useEffect(() => {
//     fetchSongs();
//   }, []);


  
//   return (
//     <div style={{
//       background:'white',
//       margin:'0',
//       padding:'0',
//       fontFamily:'Arial, sans-serif',
//       minHeight:'100vh'
//     }}>
//     <div style={{
//       padding:'5px',
//       background:'lightblue',
//       textAlign:'center'
//     }}>
//       <h1>Hello welcome to "Songs to listen" App🎵</h1>
//     </div>
//     <div style={{
//       margin:'10px',
//       padding:'10px',
//       border:'1px solid black',
//       borderRadius:'3px',
//       background:'purple',
//       color:'black',
//       fontSize:'18px',
//       fontWeight:'bold',
//       alignItems:'center',
//       fontFamily:'Georgia, serif'
//     }}>
//       <h2 style ={{textAlign:'center', color:'darkblue'}}
//       >For great music and classic hits</h2>
//     </div>
//     <div style={{
//       margin:'20px',
//       padding:'20px',
//       border:'1px solid black',
//       borderRadius:'5px',
//       background:'lightgray',
//       color:'black', 
//       alignItems:'center'
//     }}>
//       <h2 style ={{textAlign:'center', color:'darkblue'}}>Songs to listen List</h2>
//       {loading && <p style={{ color:'blueviolet'}}>Loading songs...</p>}
//       {(Songstolisten.map((song) => (
//         <SongCard 
//           key={song.song_id} 
//           songs={song} 
//         />
//       )))}
//     </div>
//     {/* add song form */}
//     <div
//       style={{
//         margin:'20px',
//         padding:'20px',
//         border:'1px solid black',
//         borderRadius:'5px',
//         background:'lightgray',
//         color:'black' ,
//         display:'flex',
//         flexDirection:'row',
//         justifyContent:'space-between'
//       }}
//     >
//       <div
//         style={{
//           margin:'20px',
//           padding:'20px',
//           border:'1px solid black',
//           borderRadius:'5px',
//           background:'lightblue',
//           color:'black' 
//         }}
//         >
//         <h2>Add a New Song</h2>
//         <form onSubmit={handleSubmit(onSubmit)} style={{display:'flex', flexDirection:'column', maxWidth:'300px'}}>
//           <label>Song Name:</label>
//           <input {...register("song_name", { required: true })} />
//           {errors.song_name && <span style={{color:'red'}}>Song name is required</span>}
          
//           <label>Release Date:</label>
//           <input type="date" {...register("release_date", { required: true })} />
//           {errors.release_date && <span style={{color:'red'}}>Please fill out the date</span>}
          
//           <label>
//             <input type="checkbox" {...register("is_listened")} />
//             Listened
//           </label>
          
//           <button type="submit" disabled={loading} style={{marginTop:'10px'}}>
//             {loading ? 'Adding...' : 'Add Song'}
//           </button>
//         </form>  
//       </div>
//       <div  style={{
//         margin:'20px',
//         padding:'20px',
//         border:'1px solid black',
//         borderRadius:'5px',
//         background:'lightgreen',
//         color:'black' ,
//         alignItems:'center'
//       }}>
//         <h3>lyrics</h3>
//         <p>"Music is the divine way to tell beautiful, poetic things to the heart." - Pablo Casals</p>
//         <input type="text" placeholder="lyrics..." style={{padding:'5px', width:'80%' ,height:'50%'}} />
//       </div>
//       {/* songs grid */}
//       <div>
//         { loading ? (
//           <div style={{
//             display:'flex',
//             flexDirection:'row',
//             alignItems:'center',
//             marginTop:'20px'
//           }} >
//             <div style={{fontSize:'10%',marginBottom:'15px'}}>⏳ Loading Lyrics...</div>
//           </div>
//         ) : (
//           <div style={{
//             display:'grid',
//             gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',
//             gap:'10px',
//             margin:'20px'
//           }}>
//             {Songs.map((song) => (
//               <SongCard 
//                 key={song.song_id} 
//                 songs={song} 
//               />
//             ))}
//           </div>
//         )}  
//       </div>
//     </div>

//   </div>
//   )
// }

// export default App