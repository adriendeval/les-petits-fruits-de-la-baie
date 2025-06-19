import { motion } from "motion/react";

export default function Presentation() {
    return (
        <div>
            <section className="relative w-full bg-white overflow-hidden py-16 md:py-24 ">
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat bg-fixed"
                    style={{
                        backgroundImage: "url('/images/accueil/background-fraises.png')",
                        zIndex: 0,
                    }}
                />
                <div className="relative w-full h-full flex flex-col lg:flex-row items-center px-0 lg:px-20 group z-10 gap-8">
                    <motion.div className="flex-1 px-4 lg:px-0"
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut"
                        }}>
                        <h3 className="text-sm text-emerald-700 uppercase font-semilight " style={{ letterSpacing: 6 }}>À Saint-Méloir-des-Ondes</h3>
                        <h1 className="text-4xl font-bold mb-4 sm:2xl">Les Petits Fruits de la Baie</h1>
                        <hr className="w-full group-hover:w-full border-2 border-red-700 transition-all duration-600 lg:w-40" />
                        <p className="mt-4 leading-relaxed sm:text-justify text-left mb-8 text-lg">
                            L'entreprise <b>Les Petits Fruits de la Baie</b>, production de fruits, plus connue sous le nom Maison Pichot, vous accueille à <b>Saint-Méloir-des-Ondes</b>, dans le département de l'Ille-et-Vilaine, depuis plus de 30 ans.
                            <br />
                            <br />
                            Nous sommes producteurs de fruits rouges et de kiwis. La ferme propose des <b>fruits</b> de pleine terre et sans traitement chimique, telles des fraises.
                        </p>
                    </motion.div>
                    <div className="w-full md:flex-1 flex justify-center md:justify-end p-0 m-0 lg:order-last">
                        <motion.img
                            initial={{ opacity: 0, x: 80 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false, amount: 0.5 }}
                            transition={{
                                duration: 0.5,
                                ease: "easeInOut"
                            }}
                            src="/images/accueil/recolte-fraises.jpeg"
                            alt="Image de fruits rouges"
                            className="w-full md:w-screen h-[500px] object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}