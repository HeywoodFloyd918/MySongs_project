import type { Song } from "./song"

export type Playlist = {
    name: string,
    // строка вида "r, g, b" — используется как rgba(${color}, alpha)
    color: string,
    songs: Song[],
    id : number,
    ownerId: number
}
