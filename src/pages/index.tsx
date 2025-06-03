import { motion } from "motion/react";
import { } from "lucide-react";

export default function Home() {
  return (
    <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.25, ease: "easeOut" }} className="flex flex-col items-center justify-center">
      <h1 className="py-8 text-4xl w-full text-center">Bienvenue !</h1>

      <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="px-4 py-2 bg-blue-500 text-white rounded cursor-pointer">
        Découvrir
      </motion.button>
    </motion.div>
  );
}