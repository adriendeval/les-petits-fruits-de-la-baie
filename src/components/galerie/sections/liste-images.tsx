import { motion } from 'motion/react';

export default function ListeImages() {
    const images = [
        { id: 1, src: '/images/galerie/image1.jpeg', alt: 'Image 1' },
        { id: 2, src: '/images/galerie/image2.jpeg', alt: 'Image 2' },
        { id: 3, src: '/images/galerie/image3.jpeg', alt: 'Image 3' },
        { id: 4, src: '/images/galerie/image4.jpeg', alt: 'Image 4' },
        { id: 5, src: '/images/galerie/image5.jpeg', alt: 'Image 5' },
        { id: 6, src: '/images/galerie/image6.jpeg', alt: 'Image 6' },
        { id: 7, src: '/images/galerie/image7.jpeg', alt: 'Image 7' },
        { id: 8, src: '/images/galerie/image8.jpeg', alt: 'Image 8' },
        { id: 9, src: '/images/galerie/image9.jpeg', alt: 'Image 9' },
        { id: 10, src: '/images/galerie/image10.jpeg', alt: 'Image 10' },
        { id: 11, src: '/images/galerie/image11.jpeg', alt: 'Image 11' }
    ];

    return (
        <div className="px-8">
            <section className="relative w-full overflow-hidden py-16 md:py-24">
                <div className="flex flex-wrap justify-center gap-8">
                    {images.map((image) => (
                        <motion.div key={image.id} className="relative cursor-pointer overflow-hidden h-60 w-full max-w-sm sm:w-[calc(50%-16px)] md:w-[calc(25%-24px)]">
                            <motion.img
                                src={image.src}
                                alt={image.alt}
                                initial={{
                                    opacity: 0,
                                    scale: 1
                                }}
                                animate={{ opacity: 0.75 }}
                                whileHover={{
                                    opacity: 1,
                                    scale: 1.025
                                }}
                                whileTap={{ scale: 0.95 }}
                                transition={{
                                    duration: 0.35,
                                    ease: 'easeInOut',
                                }}
                                onClick={() => window.open(image.src, '_blank')}
                                className="w-full h-60 object-cover"
                                loading="lazy"
                                title="Cliquez pour ouvrir l'image dans un nouvel onglet"
                            />
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}