import { motion } from 'motion/react';
import { SendHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function NousContacter() {
    return (
        <div>
            <div className="relative z-[10] bg-white">
                <section className="py-8 px-4" style={{
                    backgroundImage: "url('https://petits-fruits-de-la-baie.fr/uploads/media/images/cms/medias/thumb_/cms/medias/62ea6a15a496e_images_large.png')",
                    zIndex: 0,
                }}>
                    <motion.h1
                        className="text-center text-4xl font-bold mb-8"
                        initial={{ opacity: 0, y: -50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut"
                        }}
                    >
                        N'hésitez pas à nous contacter
                    </motion.h1>

                    <motion.div
                        className="max-w-6xl mx-auto"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                            duration: 0.5,
                            ease: "easeInOut"
                        }}
                    >
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                                <Input
                                    placeholder="Prénom"
                                    className="rounded-lg px-6 py-4 border-2 border-emerald-300 h-12 bg-white"
                                    required
                                />
                                <Input
                                    placeholder="Nom"
                                    className="rounded-lg px-6 py-4 border-2 border-emerald-300 h-12 bg-white"
                                    required
                                />
                                <Input
                                    placeholder="Téléphone"
                                    type="tel"
                                    className="rounded-lg px-6 py-4 border-2 border-emerald-300 h-12 bg-white"
                                />
                                <Input
                                    placeholder="Email"
                                    type="email"
                                    className="rounded-lg px-6 py-4 border-2 border-emerald-300 h-12 bg-white"
                                    required
                                />
                            </div>

                            <Input
                                placeholder="Objet"
                                className="rounded-lg px-6 py-4 border-2 border-emerald-300 h-12 bg-white"
                                required
                            />

                            <Textarea
                                placeholder="Votre message"
                                className="rounded-lg px-6 py-4 border-2 border-emerald-300 min-h-[150px] resize-auto bg-white"
                                required
                            />

                            <div className="flex justify-center pt-4">
                                <Button
                                    type="submit"
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-12 py-6 rounded-full text-lg font-semibold cursor-pointer w-full">
                                    Envoyer <SendHorizontal />
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </section>
            </div>
        </div>
    )
}