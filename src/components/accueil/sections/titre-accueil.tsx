import { motion } from "motion/react";
import { ChevronDown, Phone, Send } from "lucide-react";

export default function TitreAccueil() {
    return (
    <div>
        <div
            className="relative flex flex-col items-center justify-center text-white overflow-y-hidden h-[calc(100vh-80px)]"
        >
            <motion.video
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{
                    duration: 2,
                    ease: "easeInOut"
                }}
                autoPlay
                loop
                muted
                className="fixed inset-0 w-screen object-cover z-[-1] h-screen"
            >
                <source src="/videos/accueil/video.mp4" type="video/mp4" />
                Votre navigateur ne supporte pas la vidéo.
            </motion.video>
            <div className="fixed inset-0 z-0" style={{ background: "radial-gradient(circle, rgba(225,56,5,0.3) 0%, rgba(255,56,5,0.1) 100%)" }} />
            <motion.div
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.5,
                    delay: 0.25,
                    ease: "easeOut"
                }}
                className="relative items-center justify-center text-center z-[1] -top-16 md:-top-24 sm:-top-16"
            >
                <h1 className="py-2 font-bold text-shadow-lg text-4xl md:text-6xl sm:text-4xl">
                    Les Petits Fruits de la Baie
                </h1>
                <h3 className="text-2xl md:text-4xl text-shadow-lg sm:text-2xl">
                    Producteur de fruits à St-Méloir-des-Ondes
                </h3>
                <br />
            </motion.div>

            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 z-[1]">
                <motion.button
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        duration: 0.35,
                        ease: "easeOut"
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-3 mt-4 border-3 border-emerald-500 bg-emerald-500 text-white rounded-full cursor-pointer flex items-center gap-2 hover:bg-white hover:text-emerald-500 transition-colors duration-300 font-semibold"
                    onClick={() => window.location.href = "tel:02.99.89.10.06"}
                >
                    <Phone /> 02 99 89 10 06
                </motion.button>
                <motion.button
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                        duration: 0.35,
                        ease: "easeOut"
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => window.location.href = "/contact"}
                    className="px-6 py-3 mt-4 border-3 border-emerald-500 bg-white text-emerald-500 rounded-full cursor-pointer flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-colors duration-300 font-semibold"
                >
                    <Send /> Nous contacter
                </motion.button>
            </div>

            <div className="absolute bottom-4 flex flex-col items-center justify-center animate-bounce scale-200 md:scale-300">
                <ChevronDown />
            </div>
        </div>
    </div >
        );
}