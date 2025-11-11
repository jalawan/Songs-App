import { getDbPool } from "../db/dbconfig.js"

interface Songstolisten {
    song_id: number;
    song_name: string;
    release_date?: string;
    is_listened?: boolean;
    produced_at: string
}


//Get all Songs to listen Service
export const getAllSongstolistenService = async (): Promise<Songstolisten[] > => {
    const db = getDbPool()
    const results = await db.request().query('SELECT * FROM Songs')
    return results.recordset.length > 0 ? results.recordset : []
}


//get song by id
export const getSongByIdService = async (song_id: number): Promise<Songstolisten | null> => {
    const db = getDbPool() //get existing connection
    const result = await db.request()
        .input('song_id', song_id)
        .query('SELECT * FROM Songs WHERE song_id =@song_id')

    return result.recordset[0] || null
}

//Create new Song
export const createSongService = async (song_name: string, release_date: string): Promise<string> => {
    const db = getDbPool()
    const result = await db.request()
        .input('song_name', song_name)
        .input('release_date', release_date)
        .query('INSERT INTO Songs (song_name, release_date) VALUES(@song_name, @release_date)')
    return result.rowsAffected[0] === 1 ? "Song Created Successfully" : "Failed create Song try again"
}


//Update existing movie
export const updateSongService = async (song_id: number, song_name: string, release_date: string, is_listened: boolean): Promise<string> => {
    const db = getDbPool()
    const result = await db.request()
        .input('song_id', song_id)
        .input('song_name', song_name)
        .input('release_date', release_date)
        .input('is_listened', is_listened)
        .query('UPDATE Songs SET song_name = COALESCE(@song_name, song_name), release_date = COALESCE(@release_date, release_date), is_listened = COALESCE(@is_listened, is_listened) WHERE song_id = @song_id')
    return result.rowsAffected[0] === 1 ? "Movie Updated Successfully" : "Failed to update movie try again"
}



//delete by id
export const deleteSongByIdService = async (song_id:number):Promise<string> => {
    const db = getDbPool();
    const result = await db.request()
        .input("song_id", song_id)
        .query('DELETE FROM Songs WHERE song_id = @song_id')
    return result.rowsAffected[0] === 1 ? "song deleted successfully" : "Failed to delete song"
}