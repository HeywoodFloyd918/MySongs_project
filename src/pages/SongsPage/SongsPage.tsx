import type { FC } from "react"
import SongsList from "../../features/songs/components/SongsList/SongsList"

type Props = {}

const SongsPage: FC<Props> = () => {
   

    return (
        <div>
            <SongsList></SongsList>
        </div>
    )
}

export default SongsPage