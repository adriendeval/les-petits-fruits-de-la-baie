import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

type ActivityCardProps = {
    title: string;
    backgroundImage: string;
    imageSrc: string;
    redirectUrl: string;
};

const ActivityCard = ({
    title,
    backgroundImage,
    imageSrc,
    redirectUrl,
}: ActivityCardProps) => (
    <motion.div
        className="flex-1 flex flex-col items-center bg-amber-100 rounded-2xl shadow-md p-8 relative overflow-hidden"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.5 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        whileHover={{ scale: 1.015 }}
    >
        <div
            className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
                backgroundImage: `url('${backgroundImage}')`,
                zIndex: 0,
            }}
        />
        <img
            src={imageSrc}
            className="w-48 h-48 object-contain mb-6 relative z-10"
            alt={title}
        />
        <h2 className="text-2xl font-semibold mb-4 text-left relative z-10">{title}</h2>
        <motion.button
            className="px-8 py-2 border-2 border-red-500 text-red-500 rounded-full font-semibold hover:bg-red-500 hover:text-white transition-colors duration-300 cursor-pointer relative z-10 gap-2 flex items-center"
            onClick={() => window.location.href = redirectUrl}
            whileTap={{ scale: 0.95 }}
        >
            En savoir plus <ArrowRight />
        </motion.button>
    </motion.div>
);

export default function NosActivites() {
    return (
        <div>
            <section className="relative w-full overflow-hidden py-16 md:py-24 px-4 md:px-20 bg-white">
                <h1 className="text-center text-2xl md:text-5xl font-bold mb-8">Nos activités</h1>
                <div className="flex flex-col md:flex-row w-full gap-8">

                    {/* Production de fraises et kiwis */}
                    <ActivityCard
                        title="Production de fraises et kiwis"
                        backgroundImage="/images/accueil/background-fruits.png"
                        imageSrc="/images/accueil/fruits.png"
                        redirectUrl="/fruits"
                    />

                    {/* Vente de légumes BIO */}
                    <ActivityCard
                        title="Vente de légumes BIO"
                        backgroundImage="/images/accueil/background-legumes.png"
                        imageSrc="/images/accueil/legumes.png"
                        redirectUrl="/legumes"
                    />

                </div>
            </section>
        </div>
    )
}