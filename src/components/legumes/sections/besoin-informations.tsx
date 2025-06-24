import { motion } from "motion/react";

export default function BesoinInformations() {
    return (
        <div>
            <section className="p-20 relative w-full overflow-hidden">
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
                    style={{
                        backgroundImage: "url('https://petits-fruits-de-la-baie.fr/uploads/media/images/cms/medias/thumb_/cms/medias/62ea79bb6f58a_images_large.jpeg')",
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
                    Besoin de plus d'informations ?<br />
                </motion.h1>
                <motion.p
                    className="text-white text-center relative text-lg mt-4 z-10 sm:text-xl"
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{
                        duration: 0.5,
                        ease: "easeInOut",
                        delay: 0.2
                    }}
                >
                    N'hésitez pas à nous contacter, nous répondrons à toutes vos questions.
                </motion.p>
                <div className="flex justify-center relative z-10">
                    <motion.button
                        initial={{ opacity: 0, y: 80 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.25,
                            ease: "easeInOut",
                        }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => window.location.href = "/contact"}
                        className="px-6 py-3 mt-8 border-3 border-emerald-500 bg-white text-emerald-500 rounded-full cursor-pointer flex items-center gap-2 hover:bg-emerald-500 hover:text-white transition-colors duration-300 font-semibold"
                    >
                        Nous contacter
                    </motion.button>
                </div>
            </section>
        </div>
    )
}