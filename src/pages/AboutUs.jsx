import { motion } from 'framer-motion'

export default function AboutUs() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-4 py-20"
        >
            <div className="max-w-3xl mx-auto text-center">
                <h1 className="text-4xl font-bold text-brand-gold mb-8">About Duabooo</h1>
                <div className="space-y-6 text-gray-700 leading-relaxed text-lg text-left font-light">
                    <p>
                        Duabooo is a dedicated children’s apparel brand committed to redefining quality, comfort, and style for kids aged 0 to 14 years. Established with a clear vision for excellence, Duabooo was created to meet the growing demand for premium, reliable, and thoughtfully designed children’s clothing.
                    </p>
                    <p>
                        At Duabooo, we understand that children’s wear must combine durability with comfort, and style with practicality. Our collections are carefully developed to support every stage of childhood — from newborn essentials to fashion-forward designs for growing boys and girls. Each garment reflects our commitment to high-quality fabrics, superior craftsmanship, and attention to detail.
                    </p>

                    <p>
                        We offer a wide variety of apparel for both boys and girls, ensuring versatility for everyday wear, special occasions, and seasonal needs. Our focus remains on delivering products that parents can trust and children can feel confident wearing.
                    </p>
                    <p>
                        Driven by strong leadership and a forward-looking growth strategy, Duabooo is building a brand foundation based on integrity, innovation, and customer satisfaction. We aim to establish ourselves as a well-respected and recognized name in the children’s fashion industry by consistently maintaining high standards and exceeding expectations.
                    </p>
                    <p>
                        As we continue to expand, our commitment remains unwavering: to provide exceptional value, sustainable growth, and a lasting positive impact in the market. Duabooo is not just a clothing brand — it is a promise of quality, reliability, and continuous progress.
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
