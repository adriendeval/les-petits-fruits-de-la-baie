import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function CarteContact() {
    return (
        <div className="z-10 relative bg-white">
            <div className="flex flex-col md:flex-row">
                <section className="w-full md:w-2/5 overflow-hidden py-8 md:py-12 px-2 md:px-8 bg-orange-700"
                >
                    <motion.h1 className="text-center text-3xl md:text-4xl font-bold mb-6 text-white"
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut"
                        }}>
                        Contact
                    </motion.h1>

                    <motion.div className="flex flex-col gap-6 text-white ml-16"
                        initial={{ opacity: 0, x: -80 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut"
                        }}>
                        <div className="flex items-center gap-4">
                            <MapPin size={48} strokeWidth={1.5} opacity={0.5} />
                            <div>
                                <h3 className="text-2xl font-bold">Adresse</h3>
                                <p>5 Rue des Clossets, 35350 Saint-Méloir-des-Ondes</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Phone size={48} strokeWidth={1.5} opacity={0.5} />
                            <div>
                                <h3 className="text-2xl font-bold">Téléphone</h3>
                                <p>02 99 89 10 06</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Mail size={48} strokeWidth={1.5} opacity={0.5} />
                            <div>
                                <h3 className="text-2xl font-bold">Email</h3>
                                <p>p.f.b@cegetel.net</p>
                            </div>
                        </div>
                    </motion.div>

                </section>

                <motion.div className="w-full md:w-3/5"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: false, amount: 0.5 }}
                    transition={{
                        duration: 0.5,
                        ease: "easeInOut"
                    }}
                >
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d21091.605428345043!2d-1.8978969999999997!3d48.639493!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x480e9cb41e64a449%3A0xd77469e240624302!2sSoci%C3%A9t%C3%A9%20Petits%20Fruits%20de%20la%20Baie!5e0!3m2!1sfr!2sfr!4v1749717155393!5m2!1sfr!2sfr"
                        className="w-full h-[400px] md:h-full"
                        loading="lazy"
                    >
                    </iframe>
                </motion.div>

            </div>
        </div>
    )
}