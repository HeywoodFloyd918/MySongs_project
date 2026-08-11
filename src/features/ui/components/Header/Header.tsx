import { Link, useLocation } from "react-router-dom"
import style from "./Header.module.css"
function Header() {
  const location = useLocation();
  console.log(location);

  return (
    <div className={style.header}>
      <Link to={"/"} className={location.pathname==="/"?style.ref_active_border:''}>Главная</Link>
      <Link to={"/playlists"} className={location.pathname==="/playlists"?style.ref_active_border:''}>Плейлисты</Link>
    </div>
  )
}

export default Header
