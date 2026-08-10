import { useState, type FC } from "react"
import { useDispatch } from "react-redux"
import { createPlaylist } from "../../playlistsSlice";
import { useAppDispatch } from "../../../../app/";

type Props = {}

const CreatePlaylistForm: FC<Props> = () => {
    const dispatch = useAppDispatch();
    const [state, setState] = useState({ inputName: '' })

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch(createPlaylist({inputName:state.inputName}))
    }

    const inputNameHandler=(e: React.InputEvent<HTMLInputElement>)=>{
        setState({...state, inputName:e.currentTarget.value})  
    }
    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onInput={inputNameHandler} placeholder="Название плейлиста"></input>
                <button>Создать</button>
            </form>
        </div>
    )
}

export default CreatePlaylistForm