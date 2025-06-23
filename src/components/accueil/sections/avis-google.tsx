import { motion } from 'motion/react'
import { Star } from 'lucide-react'

type ReviewCardProps = {
    name: string;
    profileImage: string;
    date: string;
    rating: number;
    content: string;
    link: string;
};

const ReviewCard = ({ name, profileImage, date, rating, content, link }: ReviewCardProps) => {
    return (
        <motion.div
            className="flex flex-col bg-white rounded-lg shadow p-4 min-w-[220px] max-w-[260px] w-full"
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.5 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            whileHover={{ scale: 1.025 }}
        >
            <div className="flex items-center gap-2 mb-2">
                <img src={profileImage} className="w-8 h-8 object-cover" />
                <div>
                    <div className="font-semibold text-sm">{name}</div>
                    <div className="text-xs text-gray-400">Visité en {date}</div>
                </div>
            </div>

            <div className="flex items-center mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                        key={i}
                        className="w-4 h-4"
                        fill={i < rating ? "#f59e0b" : "#d4d4d8"}
                        stroke={i < rating ? "#f59e0b" : "#d4d4d8"}
                    />
                ))}
            </div>

            <div className="text-sm mb-2">{content}</div>

            <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 text-sm hover:underline mt-auto"
            >
                Voir l’avis sur Google
            </a>
        </motion.div>
    );
};

const reviews: ReviewCardProps[] = [
    {
        name: "Guy Aillet",
        profileImage: "/images/accueil/reviews/reviewer1.png",
        date: "août 2022",
        rating: 5,
        content: "Bons produits et très bon accueil.",
        link: "https://maps.app.goo.gl/3MEeU2PC7UX43hY17",
    },
    {
        name: "Lucas le luel",
        profileImage: "/images/accueil/reviews/reviewer2.png",
        date: "décembre 2022",
        rating: 4,
        content: "Pour ceux qui habitent dans les parages, c'est pratique et en plus on est pas obligé de prendre la voiture tout le temps...",
        link: "https://maps.app.goo.gl/b6sPfQ3Qfvpkrs839",
    },
    {
        name: "The cat",
        profileImage: "/images/accueil/reviews/reviewer3.png",
        date: "mai 2023",
        rating: 5,
        content: "Les fruits achetés directement aux petits fruits de la baie ça change du supermarché il y a un contact direct avec le producteur...",
        link: "https://maps.app.goo.gl/F8jNTF4E8mbYmrgy9",
    },
    {
        name: "Franck Savy",
        profileImage: "/images/accueil/reviews/reviewer4.png",
        date: "décembre 2021",
        rating: 5,
        content: "C'est très bien",
        link: "https://maps.app.goo.gl/GESQqy6qeUQMqTQK8",
    },
    {
        name: "Yvette Garçon",
        profileImage: "/images/accueil/reviews/reviewer5.png",
        date: "mai 2022",
        rating: 5,
        content: "Fraises délicieuses depuis des années",
        link: "https://maps.app.goo.gl/nDc2waBUauqnd1pH9",
    },
];


export default function AvisGoogle() {
    return (
        <div>
            <section className="relative w-full overflow-hidden py-8 md:py-12 px-2 md:px-8 bg-red-50">
                <h1 className="text-center text-xl md:text-4xl font-bold mb-6">Ils nous ont fait confiance</h1>
                <div className="flex flex-row flex-wrap w-full gap-4 md:gap-6 justify-center items-stretch">

                    <div className="flex flex-row flex-wrap w-full gap-4 md:gap-6 justify-center items-stretch">
                        {reviews.map((review, index) => (
                            <ReviewCard key={index} {...review} />
                        ))}
                    </div>


                </div>
            </section>
        </div>
    )
}