import type { FC } from "react";
import { Link } from "react-router-dom";
import { FaCheck } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "../../../../app/";
import { addSongToPlaylist, playlistsSelector } from "../../../playlists/playlistsSlice";
import styles from "./ChoosePlaylistPopup.module.css";
import { motion } from 'motion/react';

type Props = {
    songId: number;
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.04,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0 },
};

const ChoosePlaylistPopup: FC<Props> = (props) => {
    const playlists = useAppSelector(playlistsSelector);
    const dispatch = useAppDispatch();

    const handlePlaylistChoose = (playlistId: number) => {
        dispatch(addSongToPlaylist({ songId: props.songId, playlistId: playlistId }));
    };

    if (playlists.length === 0) {
        return (
            <div className={styles.popup_playlists}>
                <p className={styles.empty}>You have no playlists yet.</p>
                <Link to="/playlists" className={styles.create_link}>Create playlist</Link>
            </div>
        );
    }

    return (
        <div className={styles.popup_playlists}>
            <p className={styles.title}>Add to playlist:</p>
            <motion.ul
                className={styles.playlists_list}
                initial="hidden"
                animate="visible"
                variants={containerVariants}
            >
                {playlists.map((item) => {
                    // Песня уже в плейлисте — показываем галочку и не даём добавить повторно (бэкенд ответит 409)
                    const isAdded = item.songs.some((song) => song.id === props.songId);
                    return (
                        <motion.li
                            key={item.id}
                            variants={itemVariants}
                            transition={{ duration: 0.25 }}
                            className={`${styles.playlist_item} ${isAdded ? styles.added : ""}`}
                            onClick={() => !isAdded && handlePlaylistChoose(item.id)}
                            title={isAdded ? "Already in this playlist" : `Add to "${item.name}"`}
                        >
                            {/* цветная точка — цвет плейлиста */}
                            <span className={styles.color_dot} style={{ backgroundColor: `rgb(${item.color})` }}></span>
                            {item.name}
                            {isAdded && <FaCheck />}
                        </motion.li>
                    );
                })}
            </motion.ul>
        </div>
    );
};

export default ChoosePlaylistPopup;
