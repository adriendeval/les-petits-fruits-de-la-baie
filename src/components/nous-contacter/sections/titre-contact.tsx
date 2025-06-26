import { motion } from 'motion/react';


export default function TitreContact() {
    return (
        <div
            className="relative flex flex-col items-center justify-center text-white overflow-hidden h-[50vh] mt-[-80px]"
        >
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{
                    duration: 2,
                    ease: "easeInOut"
                }}
                className="absolute top-0 w-full h-full bg-center bg-cover bg-[url(/images/contact/titre-contact.jpeg)] bg-no-repeat brightness-60 contrast-125"
            />

            <motion.div
                initial={{ opacity: 0, y: -25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                    duration: 0.5,
                    delay: 0.25,
                    ease: "easeOut"
                }}
                className="relative items-center justify-center text-center z-10"
            >
                <h1 className="py-2 font-bold text-shadow-lg text-4xl sm:text-5xl md:text-4xl lg:text-5xl">
                    Nous contacter
                </h1>
                <h3 className="text-xl sm:text-3xl md:text-4xl lg:text-4xl text-shadow-lg">
                    Les Petits Fruits de la Baie
                </h3>
                <br />
            </motion.div>

        </div>
    )
}