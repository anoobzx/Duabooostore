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
                <div className="space-y-6 text-gray-600 leading-relaxed text-lg text-left">
                    <p>
                        Welcome to Duabooo, a modern kidswear brand that brings comfort and timeless style to the heart of the UAE.
                        Born from a passion for quality and design, our collections are carefully curated for playful days, special
                        family moments, and everything in between.
                    </p>
                    <p>
                        Our journey began with a simple belief: children's clothing should be as vibrant and dynamic as their
                        imaginations, without ever compromising on quality. Every piece is designed to ensure maximum comfort while
                        reflecting everyday elegance.
                    </p>
                    <div className="my-12">
                        <img
                            src="https://images.unsplash.com/photo-1471286174890-9c112cbcd5b5?w=1000&q=80"
                            alt="Our Journey"
                            className="w-full h-auto rounded-lg shadow-md"
                        />
                    </div>
                    <p>
                        At Duabooo, we celebrate the joy of childhood. Thank you for making us a part of your family's precious
                        memories.
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
