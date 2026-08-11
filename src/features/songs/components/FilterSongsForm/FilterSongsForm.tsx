import { useEffect, useState, type FC } from "react"
import { useSearchParams } from "react-router-dom";
import { useAppDispatch } from "../../../../app/";
import { fetchSongs } from "../../songsSlice";
import style from "./FilterSongsForm.module.css"
type Props = {
}

const FilterSongsForm: FC<Props> = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch()
    const [state, setState] = useState({inputValue:""});
    useEffect(() => {
        dispatch(fetchSongs(searchParams.toString()))
    }, [searchParams])
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSearchParams({ find_name: state.inputValue })
    }
    // const handleGroupClick = (artistName: string)=>{      
    //     setSearchParams({find_artist : artistName})
    // }
    return (
        <div className={style.filter_songs}>
            <form className={style.filter_songs_form} onSubmit={handleSubmit}>
                <input placeholder="Find song" onInput={(e: React.InputEvent<HTMLInputElement>) => { setState({...state, inputValue:e.currentTarget.value}) }}></input>
                <button>Искать</button>
            </form>
            {/* <span onClick={() => handleGroupClick("Nirvana")} style={{backgroundColor: "var(--color-secondary)"}}>Nirvana</span> */}
        </div>
    )
}

export default FilterSongsForm