import { motion } from 'framer-motion';

// Варианты для дочерних элементов
const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

// Варианты для родительского контейнера
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Задержка между анимациями дочерних элементов
    },
  },
};

export function StaggeredList() {
  const items = ['Элемент 1', 'Элемент 2', 'Элемент 3', 'Элемент 4'];

  return (
    <motion.ul
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      style={{ listStyle: 'none', padding: 0 }}
    >
      {items.map((item) => (
        <motion.li
          key={item}
          variants={childVariants}
          style={{ padding: '10px', margin: '5px 0', background: '#f0f0f0', borderRadius: 4 }}
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
}