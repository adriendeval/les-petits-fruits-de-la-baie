import { motion } from "motion/react";

export default function RetrouvezNous() {
    return (
        <div>
            <section className="p-20 relative w-full overflow-hidden">
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
                    style={{
                        backgroundImage: "url('/images/accueil/background-kiwis.jpeg')",
                        zIndex: 0,
                    }}
                >
                    <div
                        className="absolute inset-0 w-full h-full"
                        style={{
                            backgroundColor: "rgba(0, 0, 0, 0.5)",
                            zIndex: 1,
                        }}
                    />
                </div>
                <motion.h1
                    className="text-white display-2 text-center relative text-2xl font-semibold z-10 sm:text-4xl"
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{
                        duration: 0.5,
                        ease: "easeInOut"
                    }}
                >
                    Retrouvez-nous sur les marchés de Saint-Malo<br />
                    ainsi que tous les jeudis sur le marché de Dinan.
                </motion.h1>
            </section>
        </div>
    )
}