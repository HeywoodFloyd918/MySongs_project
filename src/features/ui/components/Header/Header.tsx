import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiLogOut } from "react-icons/fi";
import { FaItunesNote } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "../../../../app/";
import { authStatusSelector, logout, userSelector } from "../../../auth/authSlice";
import style from "./Header.module.css";

function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector(userSelector);
  const authStatus = useAppSelector(authStatusSelector);

  const logoutHandler = async () => {
    await dispatch(logout());
    navigate("/");
  };

  return (
    <div className={style.header}>
      <nav className={style.nav}>
        <Link to={"/"} className={style.logo}>
          <FaItunesNote />My Songs
        </Link>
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
      </nav>

      {/* Пока проверяем сессию — ничего не показываем, чтобы кнопки не "мигали" */}
      {authStatus !== "checking" &&
        <nav className={style.nav}>
          {user
            ? <>
              <span className={style.user}>
                {user.email}
                {user.role === "ADMIN" && <span className={style.badge}>admin</span>}
              </span>
              <button className={style.logout} onClick={logoutHandler}>
                <FiLogOut />Log out
              </button>
            </>
            : <>
              <Link
                to={"/login"}
                className={location.pathname === "/login" ? style.active : ""}
              >
                Log in
              </Link>
              <Link
                to={"/register"}
                className={location.pathname === "/register" ? style.active : ""}
              >
                Sign up
              </Link>
            </>
          }
        </nav>
      }
    </div>
  );
}

export default Header;
