import {Hono} from 'hono'
import * as Songstolistencontroller from "./Songs_to_listen.controller.js"

const songRoutes = new Hono()



//Get /songs - Get all songs
//protected by admin
songRoutes.get('songs', Songstolistencontroller.getAllSongs)

//Get on song /songs/:id - Get a specific song using Id
songRoutes.get('songs/:song_id',Songstolistencontroller.getsongById)

//POST /songs - Create a new song
songRoutes.post('songs', Songstolistencontroller.createsong)

//PUT /songs/:id - Update a specific song
songRoutes.put('songs/:song_id', Songstolistencontroller.updatesong)

//DELETE /songs/:id - Delete a specific song
songRoutes.delete('songs/:song_id', Songstolistencontroller.deletedsong)

export default songRoutes;


