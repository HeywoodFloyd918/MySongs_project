import { useState, type FC } from "react"
import { createPlaylist } from "../../playlistsSlice";
import { useAppDispatch } from "../../../../app/";
import style from "./CreatePlaylistForm.module.css"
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
        <div className={style.create_playlist}>
            <form onSubmit={handleSubmit} className={style.create_playlist_form}>
                <input onInput={inputNameHandler} placeholder="Playlist name"></input>
                <button>Create</button>
            </form>
        </div>
    )
}

export default CreatePlaylistForm