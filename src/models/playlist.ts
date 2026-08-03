import type { Song } from "./song"

export type Playlist = {
    name: string,
    color: string,
    songs: Song[],
    id : number
}
