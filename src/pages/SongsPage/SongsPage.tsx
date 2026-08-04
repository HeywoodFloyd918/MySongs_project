import type { FC } from "react"
import SongsList from "../../features/songs/components/SongsList/SongsList"
import FilterSongsForm from "../../features/songs/components/FilterSongsForm/FilterSongsForm"

type Props = {}

const SongsPage: FC<Props> = () => {
   

    return (
        <div>
            <FilterSongsForm></FilterSongsForm>
            <SongsList></SongsList>
        </div>
    )
}

export default SongsPage