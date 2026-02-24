import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import Butterfly from '../components/layout/Butterfly'
import boy1 from '../assets/boy1.webp'
import boy2 from '../assets/boy2.webp'
import girl1 from '../assets/girl1.webp'
import girl2 from '../assets/girl2.webp'

export default function Home() {
    const heroSlides = [
        {
            image: "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=1600&q=80",
            title: "Ramadan Edit '25",
            subtitle: "Elegance for the little ones"
        },
        {
            image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=1600&q=80",
            title: "Summer Collection",
            subtitle: "Bright, airy, and full of joy"
        },
        {
            image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=1600&q=80",
            title: "Everyday Comfort",
            subtitle: "Perfect for their daily adventures"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(timer);
    }, [heroSlides.length]);

    return (
        <div className="w-full relative overflow-x-hidden">
            <Butterfly />

            {/* Hero Slideshow */}
            <section className="relative w-full h-[70vh] bg-gray-200 flex items-center justify-center overflow-hidden">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentSlide}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1 }}
                        className="absolute inset-0"
                    >
                        <img
                            src={heroSlides[currentSlide].image}
                            alt="Hero Background"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40" />
                    </motion.div>
                </AnimatePresence>

                <div className="z-10 text-center text-white px-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentSlide}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -20, opacity: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col items-center"
                        >
                            <h1 className="text-5xl md:text-7xl font-bold mb-4 font-hero tracking-wide">
                                {heroSlides[currentSlide].title}
                            </h1>
                            <p className="text-xl md:text-2xl mb-8 italic font-hero text-brand-mint-light">
                                {heroSlides[currentSlide].subtitle}
                            </p>
                        </motion.div>
                    </AnimatePresence>
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link to="/" className="bg-brand-gold text-black px-10 py-4 font-bold tracking-widest hover:bg-white transition duration-300 rounded-sm">
                            SHOP NOW
                        </Link>
                    </motion.div>
                </div>

                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3 z-20">
                    {heroSlides.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentSlide(index)}
                            className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? 'bg-brand-gold w-8' : 'bg-white/50 hover:bg-white'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Category Grid */}
            <section className="py-20 container mx-auto px-4">
                <h2 className="text-center text-2xl font-bold tracking-widest mb-12">SHOP BY CATEGORY</h2>
                <div className="flex flex-wrap justify-center gap-8 sm:gap-10 md:gap-12">
                    {[
                        { name: 'BOYS SET (8-16Y)', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80' },
                        { name: 'BABY SUITS', img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&q=80' },
                        { name: 'BOYS SET (2-8Y)', img: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=500&q=80' },
                        { name: 'NIGHTWEAR', img: 'https://images.unsplash.com/photo-1502759683299-cdcd6974244f?w=500&q=80' },
                        { name: 'GIRLS SET(8-16Y)', img: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=500&q=80' },
                        { name: 'Baby Sets', img: 'https://images.unsplash.com/photo-1522771930-78848d526947?w=500&q=80' },
                        { name: 'ACTIVE WEAR', img: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=500&q=80' },
                        { name: 'Duabooo specials', img: 'https://images.unsplash.com/photo-1519241047957-be31d7379a5d?w=500&q=80' },
                    ].map((cat, idx) => (
                        <div key={idx} className="flex flex-col items-center group cursor-pointer w-24 sm:w-32 md:w-36 lg:w-40 text-center">
                            <div className="w-full aspect-square overflow-hidden rounded-full mb-4 border-2 border-transparent group-hover:border-brand-gold transition-all duration-300">
                                <img
                                    src={cat.img}
                                    alt={cat.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />
                            </div>
                            <h3 className="font-semibold text-xs lg:text-sm tracking-wide leading-tight uppercase">{cat.name}</h3>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Collection Placeholder */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">NEW IN</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { id: '1', name: "Cute Nautical Print T-Shirt Set", price: 120, originalPrice: 150, isNew: true },
                            { id: '2', name: "Boys Summer Vibes Set", price: 135, originalPrice: null, isNew: false },
                            { id: '3', name: "Pink Occasion Dress", price: 210, originalPrice: 250, isNew: true },
                            { id: '4', name: "Baby Boys Sailor Suit", price: 180, originalPrice: null, isNew: false }
                        ].map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button className="border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All
                        </button>
                    </div>
                </div>
            </section>

            {/* Boys Collection */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">BOYS COLLECTION</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { id: 'b1', name: "Boys Classy Outfit", price: 145, image: boy1, isNew: true },
                            { id: 'b2', name: "Boys Casual Set", price: 130, image: boy2, isNew: false },
                            { id: 'b3', name: "Boys Summer Polo", price: 95, originalPrice: 120, isNew: false },
                            { id: 'b4', name: "Boys Smart Chinos", price: 160, isNew: true }
                        ].map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button className="border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All Boys
                        </button>
                    </div>
                </div>
            </section>

            {/* Girls Collection */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">GIRLS COLLECTION</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { id: 'g1', name: "Girls Floral Dress", price: 180, image: girl1, isNew: true },
                            { id: 'g2', name: "Girls Elegant Outfit", price: 210, image: girl2, isNew: false },
                            { id: 'g3', name: "Girls Summer Top", price: 110, originalPrice: 135, isNew: false },
                            { id: 'g4', name: "Girls Party Skirt", price: 155, isNew: true }
                        ].map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                    <div className="text-center mt-12">
                        <button className="border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All Girls
                        </button>
                    </div>
                </div>
            </section>

            {/* Newsletter / Contact Promo Section */}
            <section className="bg-brand-mint/20 py-20 text-center">
                <div className="container mx-auto px-4 max-w-2xl">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Stay in the Loop</h2>
                    <p className="text-gray-600 mb-8">
                        Join the Duabooo family and be the first to know about new collections, seasonal edits, and exclusive offers.
                    </p>
                    <form className="flex flex-col sm:flex-row gap-4 justify-center" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="px-6 py-3 w-full sm:w-2/3 border border-gray-300 focus:outline-none focus:border-brand-mint-dark"
                            required
                        />
                        <button
                            type="submit"
                            className="bg-black text-white px-8 py-3 font-medium hover:bg-brand-gold transition whitespace-nowrap"
                        >
                            Sign Up
                        </button>
                    </form>
                </div>
            </section>
        </div>
    )
}
