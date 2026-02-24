import { motion } from 'framer-motion';

export default function Butterfly() {
    return (
        <motion.div
            initial={{
                x: '-10vw',
                y: '50vh',
                opacity: 0,
                scale: 0.5
            }}
            animate={{
                x: ['-10vw', '20vw', '50vw', '80vw', '110vw'],
                y: ['50vh', '30vh', '60vh', '20vh', '40vh'],
                opacity: [0, 1, 1, 1, 0],
                scale: [0.5, 1, 0.8, 1.2, 0.5],
                rotate: [0, 15, -15, 20, 0]
            }}
            transition={{
                duration: 15,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "loop"
            }}
            className="fixed z-50 pointer-events-none"
        >
            {/* SVG Butterfly Graphic */}
            <svg
                width="40"
                height="40"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-brand-gold"
            >
                <path
                    d="M12 2C12 2 10 5.5 10 8C10 10.5 12 12 12 12C12 12 14 10.5 14 8C14 5.5 12 2 12 2Z"
                    fill="currentColor"
                    opacity="0.8"
                />
                <motion.path
                    animate={{ scaleX: [1, 0.3, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                    d="M12 8C12 8 6 4 3 6C0 8 2 13 5 13C8 13 12 10 12 10"
                    fill="currentColor"
                />
                <motion.path
                    animate={{ scaleX: [1, 0.3, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                    d="M12 8C12 8 18 4 21 6C24 8 22 13 19 13C16 13 12 10 12 10"
                    fill="currentColor"
                />
                <motion.path
                    animate={{ scaleX: [1, 0.5, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                    d="M12 10C12 10 7 14 6 17C5 20 9 22 11 19C13 16 12 13 12 13"
                    fill="currentColor"
                    opacity="0.8"
                />
                <motion.path
                    animate={{ scaleX: [1, 0.5, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                    d="M12 10C12 10 17 14 18 17C19 20 15 22 13 19C11 16 12 13 12 13"
                    fill="currentColor"
                    opacity="0.8"
                />
            </svg>
        </motion.div>
    );
}
