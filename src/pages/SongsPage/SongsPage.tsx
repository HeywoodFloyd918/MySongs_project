import type { FC } from "react"
import SongsList from "../../features/songs/components/SongsList/SongsList"
import FilterSongsForm from "../../features/songs/components/FilterSongsForm/FilterSongsForm"
import style from '../UniversalPagesStyle.module.css'
type Props = {}

const SongsPage: FC<Props> = () => {
   

    return (
        <div className={style.page_universal}>
            <FilterSongsForm></FilterSongsForm>
            <SongsList></SongsList>
        </div>
    )
}

export default SongsPage