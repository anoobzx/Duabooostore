import { motion } from 'framer-motion'

export default function FounderMessage() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="container mx-auto px-4 py-20"
        >
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12 bg-gray-50 p-8 md:p-12 shadow-sm rounded-lg border border-brand-mint-light">
                <div className="w-full md:w-1/3">
                    <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-inner">
                        <img
                            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80"
                            alt="Shasiya MA"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
                <div className="w-full md:w-2/3 space-y-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">A Message from Our Founder</h1>
                    <div className="w-16 h-1 bg-brand-gold mb-6"></div>

                    <div className="text-gray-600 leading-relaxed italic border-l-4 border-brand-mint pl-6 py-2">
                        "When I envisioned Duabooo, I didn't just want to create another clothing brand. I wanted to craft stories woven in fabric—pieces that children love to wear and parents love to see them in. Quality, comfort, and a touch of magic; that is the Duabooo promise."
                    </div>

                    <p className="text-gray-600">
                        Our commitment is to bring you the finest children's wear that perfectly balances modern aesthetics with the practical needs of active kids. Every collection is a labor of love, designed specifically with the vibrant spirit of the UAE in mind.
                    </p>

                    <div className="pt-8 text-right">
                        <div className="text-3xl" style={{ fontFamily: "'Brush Script MT', cursive" }}>
                            Shasiya MA
                        </div>
                        <p className="text-sm text-gray-500 mt-2 font-medium">FOUNDER & CEO, DUABOOO</p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
