import { useState, type FC } from "react"

type Props = {}

const CreatePlaylistForm: FC<Props> = () => {

    const [state, setState] = useState({ inputName: '', inputColor: '' })

    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()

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
                <button ></button>
            </form>
        </div>
    )
}

export default CreatePlaylistForm