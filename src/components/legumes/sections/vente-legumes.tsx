import { motion } from "motion/react";

export default function VenteLegumes() {
    return (
        <div>
            <section className="relative w-full overflow-hidden py-16 md:py-24">
                <div
                    className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('https://petits-fruits-de-la-baie.fr/uploads/media/images/cms/medias/thumb_/cms/medias/62ea6c7999507_images_large.png')",
                        zIndex: 1,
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
                        <h3 className="text-sm text-emerald-700 uppercase font-semilight " style={{ letterSpacing: 6 }}>Saint-Méloir-des-Ondes</h3>
                        <h1 className="text-4xl font-bold mb-4 sm:2xl">Légumes BIO</h1>
                        <hr className="w-full group-hover:w-full border-2 border-red-700 transition-all duration-600 lg:w-40" />
                        <p className="mt-4 leading-relaxed sm:text-justify text-left mb-8 text-lg">
                            Investie dans le développement durable et local, la ferme des petits fruits de la baie vous propose des légumes bio, de saison, frais et de qualité, produits localement et respectueux de la planète et des personnes.
                            <br />
                            <br />
                            Le site des producteurs de légumes bio Mikael et Murielle Jouquan se trouve  juste à côté, dans la commune de La Fresnais.
                            <br />
                            <br />
                            La ferme, <b>Les Petits Fruits de la Baie</b>, à Saint-Méloir-des-Ondes, vous accueille dans son magasin
                            <br />
                            <br />
                            Le Mercredi et Vendredi de 9h à 12h et de 15h à 18h d'Octobre à Avril .
                            <br />
                            <br />
                            Du Lundi au Vendredi de 10h à 12h et de 15h à 18h30 de Mai à Septembre.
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
                            src="https://petits-fruits-de-la-baie.fr/uploads/media/images/cms/medias/thumb_/cms/medias/62ea2eec699eb_images_large.jpeg"
                            alt="Image de fruits rouges"
                            className="w-full md:w-screen h-[500px] object-cover"
                        />
                    </div>
                </div>
            </section>
        </div>
    )
}