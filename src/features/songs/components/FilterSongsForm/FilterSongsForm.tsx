import { useEffect, useState, type FC } from "react"
import { useSearchParams } from "react-router-dom";
import { useAppDispatch } from "../../../../app/";
import { fetchSongs } from "../../songsSlice";

type Props = {
}

const FindSongForm: FC<Props> = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch()
    const [inputValue, setInputValue] = useState({""});
    useEffect(() => {
        dispatch(fetchSongs())
    }, [searchParams])
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSearchParams({ find_name: inputValue })
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onInput={(e: React.InputEvent<HTMLInputElement>) => { setInputValue(e.currentTarget.value) }}></input>
                <button></button>
                <p>Nirvana</p>
            </form>
        </div>
    )
}

export default FindSongForm