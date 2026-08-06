import { useState, type FC } from "react"
import { useDispatch } from "react-redux"
import { createPlaylist } from "../../playlistsSlice";
import { useAppDispatch } from "../../../../app/";

type Props = {}

const CreatePlaylistForm: FC<Props> = () => {
    const dispatch = useAppDispatch();
    const [state, setState] = useState({ inputName: '', inputColor: '' })

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch(createPlaylist({inputName:state.inputName,inputColor: state.inputColor}))
    }

    const inputNameHandler=(e: React.InputEvent<HTMLInputElement>)=>{
        setState({...state, inputName:e.currentTarget.value})  
    }
    
    const inputColorHandler=(e: React.InputEvent<HTMLInputElement>)=>{
        setState({...state, inputColor:e.currentTarget.value})  
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input onInput={inputNameHandler} placeholder="Название плейлиста"></input>
                <input onInput={inputColorHandler} placeholder="Цвет плейлиста"></input>
                <button>Создать</button>
            </form>
        </div>
    )
}

export default CreatePlaylistForm