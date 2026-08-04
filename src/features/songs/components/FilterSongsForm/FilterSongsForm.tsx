import { useEffect, useState, type FC } from "react"
import { useSearchParams } from "react-router-dom";
import { useAppDispatch } from "../../../../app/";
import { fetchSongs } from "../../songsSlice";

type Props = {
}

const FilterSongsForm: FC<Props> = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const dispatch = useAppDispatch()
    const [state, setState] = useState({inputValue:""});
    useEffect(() => {
        console.log(searchParams.toString());
        dispatch(fetchSongs(searchParams.toString()))
    }, [searchParams])
    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        setSearchParams({ find_name: state.inputValue })
    }
    const handleGroupClick = (artistName: string)=>{
        console.log(state.inputValue);
        
        setSearchParams({find_artist : artistName})
    }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onInput={(e: React.InputEvent<HTMLInputElement>) => { setState({...state, inputValue:e.currentTarget.value}) }}></input>
                <button>Искать</button>
            </form>
            <span onClick={() => handleGroupClick("Nirvana")} style={{backgroundColor: "green",borderRadius: "10%"}}>Nirvana</span>
        </div>
    )
}

export default FilterSongsForm