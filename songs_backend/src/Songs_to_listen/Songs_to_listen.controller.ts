import type {Context} from "hono"
import * as SongstolistenService from "./Songs_to_listen.service.js"


//get all songs
export const getAllSongs = async (c: Context) =>{

try{
    const songs =await SongstolistenService.getAllSongstolistenService()
    //console.log ("Songs data:", results)
    if (songs.length===0){
        return c.json(songs)
    } 
    return c.json(songs)
} catch (error){
 console.log("Failed to fetch songs:", error)
    return c.json({ error: 'Failed to fetch songs' }, 500);
  }
}
 
//Get on song /songs/:id - Get a specific song using Id
export const getsongById = async (c: Context) => {
  const song_id = parseInt(c.req.param("song_id"))

  try {
    const song = await SongstolistenService.getSongByIdService(song_id)
    if (song === null ) {
      return c.json({ error: "No song found" }, 404)
    }
    return c.json(song)

  } catch (error) {
    console.log('Error fetching song:', error)
    return c.json({ error: "Error fetching song" }, 500)
  }
}

//POST /songs - Create a new song
export const createsong = async (c: Context) => {

  const { song_name, release_date } = await c.req.json()
  try {
    const newsong = await SongstolistenService.createSongService(song_name, release_date)
    if (newsong === "Failed create song try again") {
      return c.json({ error: 'song not created try again later' }, 404)
    }
    // const emailRes = sendNotificationEmail()
    return c.json({ message: newsong}, 201)

  } catch (error) {
    console.log("Error creating song:", error)
    return c.json({ error: "Failed to create song" }, 500)
  }
}

//PUT /songs/:id - Update a specific song
export const updatesong = async (c: Context) => {
  const song_id = parseInt(c.req.param("song_id"))
  const { song_name, release_date, is_watched } = await c.req.json()
  try {

    //check song exist
    const ifsongExist = await SongstolistenService.getSongByIdService(song_id)
    if (ifsongExist === null ) {
      return c.json({ error: "song not found" }, 404)
    }

    // update song
    const updatedsong = await SongstolistenService.updateSongService(song_id, song_name, release_date, is_watched)
    if(updatedsong === "Failed to update song try again" ){
      return c.json({error:"Failed to updated"},404)
    }

    return c.json({message:updatedsong},200)

  } catch (error) {
    console.error('Error updating song:', error);
    return c.json({ error: 'Failed to update song' }, 500);
  }
}

//DELETE /songs/:id - Delete a specific song
export const deletedsong = async(c: Context) => {
  const song_id = parseInt(c.req.param("song_id"))


  try {
    //check song exist
    const ifsongExist = await SongstolistenService.getSongByIdService(song_id)
    if (ifsongExist === null) {
      return c.json({ error: "song not found" }, 404)
    }

    //delete song
    const deletedsong = await SongstolistenService.deleteSongByIdService(song_id)

    if (deletedsong === "Failed to delete" ){
      return c.json({error:deletedsong},404)
    }

    return c.json({message:"song Deleted successfully 🎊"},200)

  } catch (error) {
    console.error('Error deleting song:', error);
        return c.json({ error: 'Failed to delete song' }, 500);
  }  
} 
