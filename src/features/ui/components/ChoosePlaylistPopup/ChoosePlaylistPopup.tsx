import type { FC } from "react";
import { useAppDispatch, useAppSelector } from "../../../../app/";
import { addSongToPlaylist, playlistsSelector } from "../../../playlists/playlistsSlice";
import styles from "./ChoosePlaylistPopup.module.css";
import { motion } from 'framer-motion';

type Props = {
    songId: number;
};

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

const ChoosePlaylistPopup: FC<Props> = (props) => {
    const playlists = useAppSelector(playlistsSelector);
    const dispatch = useAppDispatch();

    const handlePlaylistChoose = (playlistId: number) => {
        dispatch(addSongToPlaylist({ songId: props.songId, playlistId: playlistId }));
    };

    return (
        <ul className={styles.popup_playlists}>
            <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}
            >
                {playlists.map((item) => (
                    <motion.div
                        key={item.id}
                        variants={itemVariants}
                        transition={{ duration: 0.8 }}
                        className={styles.playlist_item}          // ← новый класс
                        onClick={() => handlePlaylistChoose(item.id)} // ← клик перенесён сюда
                    >
                        <p>{item.name}</p>
                    </motion.div>
                ))}
            </motion.div>
        </ul>
    );
};

export default ChoosePlaylistPopup;