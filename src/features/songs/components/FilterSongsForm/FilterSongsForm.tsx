import { useEffect, type FC } from "react"
import { useSearchParams } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { FiSearch } from "react-icons/fi";
import { useAppDispatch } from "../../../../app/";
import { fetchSongs } from "../../songsSlice";
import style from "./FilterSongsForm.module.css"

const FilterSongsForm: FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch()
    const findName = searchParams.get("find_name") ?? ""
    const findArtist = searchParams.get("find_artist")

    // Песни грузим при каждом изменении query-параметров (поиск, фильтр по артисту, кнопки назад/вперёд)
    useEffect(() => {
        dispatch(fetchSongs(searchParams.toString()))
    }, [searchParams, dispatch])

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const nextParams = new URLSearchParams(searchParams)
        const value = String(new FormData(e.currentTarget).get("find_name") ?? "").trim()
        // Пустой find_name бэкенд отклоняет (400), поэтому просто убираем параметр
        if (value) nextParams.set("find_name", value)
        else nextParams.delete("find_name")
        setSearchParams(nextParams)
    }

    const resetArtistHandler = () => {
        const nextParams = new URLSearchParams(searchParams)
        nextParams.delete("find_artist")
        setSearchParams(nextParams)
    }

    return (
        <div className={style.filter_songs}>
            <form className={style.filter_songs_form} onSubmit={handleSubmit}>
                {/* key пересоздаёт поле, когда find_name меняется извне (кнопки назад/вперёд) */}
                <input key={findName} name="find_name" placeholder="Find song" defaultValue={findName}></input>
                <button><FiSearch />Search</button>
            </form>
            {findArtist &&
                <span className={style.artist_filter} onClick={resetArtistHandler} title="Reset artist filter">
                    Artist: {findArtist}<IoClose />
                </span>
            }
        </div>
    )
}

export default FilterSongsForm
