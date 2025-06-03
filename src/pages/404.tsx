import { House } from "lucide-react";
import { motion } from "motion/react";

export default function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center">
            <h1 className="text-8xl w-full text-center font-bold">404</h1>
            <h1 className="py-8 text-4xl w-full text-center">Page non trouvée</h1>
            <p className="text-center">Désolé, la page que vous cherchez n'existe pas.</p>
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 mt-4 bg-blue-500 text-white rounded cursor-pointer flex items-center gap-2"
                onClick={() => window.location.href = "/"}
            >
                <House />  Retour à l'accueil
            </motion.button>
        </div>
    );
}