import type { FC } from "react"
import { useAppDispatch, useAppSelector } from "../../../../app/";
import { addSongToPlaylist, playlistsSelector } from "../../../playlists/playlistsSlice";
import styles from "./ChoosePlaylistPopup.module.css"
import { motion } from 'framer-motion';

type Props = {
    songId: number
}

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08, // задержка между появлением дочерних элементов – 0.08с
        },
    },
};
const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // стартовое: невидим, смещён вниз
    visible: { opacity: 1, y: 0 }, // конечное: видим, на месте
};

const ChoosePlaylistPopup: FC<Props> = (props) => {
    const playlists = useAppSelector(playlistsSelector);
    const dispatch = useAppDispatch();
    const handlePlaylistChoose = (playlistId: number) => {
        dispatch(addSongToPlaylist({ songId: props.songId, playlistId: playlistId }))
    }
    return (
        <ul className={styles.popup_playlists}>
            {/* {playlists.map((item) =>
                <li key={item.id} onClick={() => handlePlaylistChoose(item.id)}>{item.name}</li>
            )} */}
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
                        transition={{ duration: 0.8 }} // длительность анимации для каждого
                    >
                        <p key={item.id} onClick={() => handlePlaylistChoose(item.id)}>{item.name}</p>
                    </motion.div>
                ))}
            </motion.div>
        </ul >
    )
}

export default ChoosePlaylistPopup