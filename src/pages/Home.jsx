import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import ProductCard from '../components/product/ProductCard'
import Butterfly from '../components/layout/Butterfly'
import boy1 from '../assets/boy1.webp'
import boy2 from '../assets/boy2.webp'
import girl1 from '../assets/girl1.webp'
import girl2 from '../assets/girl2.webp'
import hero1 from '../assets/hero1.webp'
import hero2 from '../assets/hero2.webp'
import hero3 from '../assets/hero3.webp'
import hero4 from '../assets/hero4.webp'
import hero5 from '../assets/hero5.webp'
import productsData from '../data/products.json'

export default function Home() {
    const heroSlides = [
        {
            image: hero1,
            title: "Ramadan Edit '26",
            subtitle: "Elegance for the little ones"
        },
        {
            image: hero2,
            title: "Summer Collection",
            subtitle: "Bright, airy, and full of joy"
        },
        {
            image: hero3,
            title: "Everyday Comfort",
            subtitle: "Perfect for their daily adventures"
        },
        {
            image: hero4,
            title: "Playful Prints",
            subtitle: "Let their imagination run wild"
        },
        {
            image: hero5,
            title: "Special Occasions",
            subtitle: "Memories that last a lifetime"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [showPromoPopup, setShowPromoPopup] = useState(true);

    // Helper to get mixed category new products
    const getMixedNewProducts = () => {
        const newItems = productsData.filter(p => p.isNew && !p.isPj);
        const mixed = [];
        const seenCategories = new Set();

        // Pass 1: Get one from each available category
        for (const p of newItems) {
            if (!seenCategories.has(p.category)) {
                seenCategories.add(p.category);
                mixed.push(p);
                if (mixed.length === 4) break;
            }
        }

        // Pass 2: Fill remaining slots if we didn't get 4 distinct categories
        if (mixed.length < 4) {
            for (const p of newItems) {
                if (!mixed.find(m => m.id === p.id)) {
                    mixed.push(p);
                    if (mixed.length === 4) break;
                }
            }
        }
        return mixed;
    };

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
        }, 5000); // Change slide every 5 seconds
        return () => clearInterval(timer);
    }, [heroSlides.length]);

    // Marquee content repeated for seamless loop
    const marqueeContent = Array(10).fill("✨ LAUNCH OFFER: GET 10% OFF EVERYTHING! ✨");

    return (
        <div className="w-full relative overflow-x-hidden">
            <Butterfly />

            {/* Bottom Corner Promo Popup */}
            <AnimatePresence>
                {showPromoPopup && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", stiffness: 300, damping: 25, delay: 1 }}
                        className="fixed bottom-6 right-6 z-50 bg-white rounded-xl shadow-2xl p-6 border-2 border-brand-gold w-72 md:w-80"
                    >
                        <button
                            onClick={() => setShowPromoPopup(false)}
                            className="absolute top-2 right-2 text-gray-400 hover:text-black transition"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                        <div className="text-center">
                            <div className="text-3xl mb-2">🎉</div>
                            <h3 className="font-bold text-lg mb-2 text-gray-900 leading-tight">Celebrate Our Launch!</h3>
                            <p className="text-sm text-gray-600 mb-4">Enjoy a <span className="font-bold text-brand-gold">10% discount</span> on your entire first order.</p>
                            <button
                                onClick={() => {
                                    setShowPromoPopup(false);
                                    window.scrollTo({ top: document.querySelector('.category-grid')?.offsetTop || 500, behavior: 'smooth' });
                                }}
                                className="w-full bg-black text-white py-2 rounded-md font-medium text-sm hover:bg-brand-gold transition-colors duration-300"
                            >
                                Shop Collection
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Launch Promo Marquee */}
            <div className="w-full bg-brand-gold text-black py-2.5 z-20 relative overflow-hidden flex shadow-sm">
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 15
                    }}
                    className="flex whitespace-nowrap"
                >
                    <div className="flex space-x-12 items-center text-sm md:text-base font-bold tracking-[0.2em] uppercase px-6">
                        {marqueeContent.map((text, index) => (
                            <span key={index}>{text}</span>
                        ))}
                    </div>
                </motion.div>
            </div>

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
                        'Boys set (2-8 Y)',
                        'Girls Set (2-8 Y)',
                        'Girls Dress',
                        'baby sets',
                        'Boys Set (8-14 Y)',
                        'Accessories'
                    ].map((catName, idx) => {
                        const productWithImage = productsData.find(p => p.category && p.category.toLowerCase() === catName.toLowerCase() && p.image && !p.image.includes('unsplash') && !p.isPj);
                        const catImg = productWithImage ? productWithImage.image : 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500&q=80';
                        return (
                            <Link
                                to={`/category/${encodeURIComponent(catName)}`}
                                key={idx}
                                className="flex flex-col items-center group cursor-pointer w-24 sm:w-32 md:w-36 lg:w-40 text-center"
                            >
                                <div className="w-full aspect-square overflow-hidden rounded-full mb-4 border-2 border-transparent group-hover:border-brand-gold transition-all duration-300">
                                    <img
                                        src={catImg}
                                        alt={catName}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                    />
                                </div>
                                <h3 className="font-semibold text-xs lg:text-sm tracking-wide leading-tight uppercase">{catName}</h3>
                            </Link>
                        )
                    })}
                </div>
            </section>

            {/* Featured Collection Placeholder */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">NEW IN</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {getMixedNewProducts()
                            .map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link to="/category/New%20In" className="inline-block border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All
                        </Link>
                    </div>
                </div>
            </section>

            {/* Boys Collection */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">BOYS COLLECTION</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {productsData
                            .filter(p => p.category && p.category.toLowerCase().includes('boys') && !p.isPj)
                            .slice(0, 4)
                            .map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link to="/category/Boys%20set%20(2-8%20Y)" className="inline-block border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All Boys
                        </Link>
                    </div>
                </div>
            </section>

            {/* Girls Collection */}
            <section className="bg-gray-50 py-20">
                <div className="container mx-auto px-4">
                    <h2 className="text-center text-2xl font-bold tracking-widest mb-12">GIRLS COLLECTION</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {productsData
                            .filter(p => p.category && p.category.toLowerCase().includes('girls') && !p.isPj)
                            .slice(0, 4)
                            .map((product) => (
                                <ProductCard key={product.id} {...product} />
                            ))}
                    </div>
                    <div className="text-center mt-12">
                        <Link to="/category/Girls%20Set%20(2-8%20Y)" className="inline-block border border-black px-8 py-3 font-medium hover:bg-black hover:text-white transition">
                            View All Girls
                        </Link>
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
