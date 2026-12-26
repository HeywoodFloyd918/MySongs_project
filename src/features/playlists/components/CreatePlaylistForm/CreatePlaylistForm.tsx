import { useState, type FC } from "react"
import { createPlaylist } from "../../playlistsSlice";
import { useAppDispatch } from "../../../../app/";
import { FiPlus } from "react-icons/fi";
import style from "./CreatePlaylistForm.module.css"

const CreatePlaylistForm: FC = () => {
    const dispatch = useAppDispatch();
    const [state, setState] = useState({ inputName: '' })
    const [error, setError] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        const inputName = state.inputName.trim()
        if (!inputName) {
            setError("Enter playlist name")
            return
        }

        setIsSubmitting(true)
        try {
            await dispatch(createPlaylist({ inputName })).unwrap()
            setState({ inputName: '' })
            setError(null)
        } catch (message) {
            setError(message as string)
        } finally {
            setIsSubmitting(false)
        }
    }

    const inputNameHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
        setState({ ...state, inputName: e.currentTarget.value })
        if (error) setError(null)
    }

    return (
        <div className={style.create_playlist}>
            <form onSubmit={handleSubmit} className={style.create_playlist_form}>
                <input onChange={inputNameHandler} value={state.inputName} maxLength={100} placeholder="Playlist name"></input>
                <button disabled={isSubmitting}><FiPlus />Create</button>
            </form>
            {error && <p className={style.error}>{error}</p>}
        </div>
    )
}

export default CreatePlaylistForm
