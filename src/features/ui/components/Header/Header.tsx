import { Link, useLocation } from "react-router-dom";
import style from "./Header.module.css";

function Header() {
  const location = useLocation();

  return (
    <div className={style.header}>
      <Link
        to={"/"}
        className={location.pathname === "/" ? style.active : ""}
      >
        Main
      </Link>
      <Link
        to={"/playlists"}
        className={location.pathname === "/playlists" ? style.active : ""}
      >
        Playlists
      </Link>
    </div>
  );
}

export default Header;