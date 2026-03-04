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

                    <div className="space-y-4 text-gray-700 leading-relaxed font-light text-lg">
                        <p>
                            At Duabooo, our journey began with a simple yet powerful vision — to create a children’s apparel brand that parents can trust and children can feel confident wearing.
                        </p>

                        <p>
                            As a brand dedicated to serving children aged 0 to 14 years, we understand the responsibility that comes with designing clothing for the most important stage of life. Every product we introduce reflects our commitment to quality, safety, comfort, and thoughtful design. We believe that children deserve apparel that supports their movement, creativity, and individuality while giving parents complete confidence in durability and value.
                        </p>

                        <p>
                            From the very beginning, our focus has been clear: to build Duabooo into a respected and recognized name in the children’s fashion industry. We are committed to maintaining the highest standards in fabric selection, craftsmanship, and customer service. Our growth strategy is rooted in innovation, consistency, and long-term sustainability.
                        </p>

                        <div className="border-l-4 border-brand-mint pl-6 py-2 italic font-medium my-6">
                            "Duabooo is more than a business — it is a vision for the future. We aim to grow responsibly, expand strategically, and continuously improve our offerings to meet the evolving needs of modern families."
                        </div>

                        <p>
                            I sincerely thank our customers, partners, and team members for being part of this journey. With your trust and support, we look forward to building Duabooo into a brand that stands for excellence, reliability, and lasting value.
                        </p>
                    </div>

                    <div className="pt-8 text-right">
                        <div className="text-3xl" style={{ fontFamily: "'Brush Script MT', cursive" }}>
                            Shasiya MA
                        </div>
                        <p className="text-sm text-gray-500 mt-2 font-bold tracking-widest uppercase">Chairperson & Founder</p>
                        <p className="text-xs text-brand-mint-dark font-medium uppercase tracking-widest mt-1">Duabooo</p>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
