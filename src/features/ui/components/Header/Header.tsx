import { Link } from "react-router-dom"

function Header() {
  return (
    <>
      <Link to={"/"}>Главная</Link>
      <Link to={"/playlists"}>Плейлисты</Link>
    </>
  )
}

export default Header
