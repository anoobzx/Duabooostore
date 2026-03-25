import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Menu, Search, X, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import logo from '../../assets/Logo.png'

const CATEGORIES = [
    'baby sets',
    'Boys set (2-8 Y)',
    'Girls Set (2-8 Y)',
    'Girls Dress',
    'Boys Set (8-14 Y)',
    'Girls set (8-14Y)',
    'Accessories',
    'More Styles'
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isVisible, setIsVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            // Top of page
            if (currentScrollY < 50) {
                setIsScrolled(false)
                setIsVisible(true)
            } else {
                setIsScrolled(true)
                // Scroll down = hide, scroll up = show
                if (currentScrollY > lastScrollY) {
                    setIsVisible(false)
                } else {
                    setIsVisible(true)
                }
            }
            setLastScrollY(currentScrollY)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    const handleSearchSubmit = (e) => {
        e.preventDefault()
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
            setIsSearchOpen(false)
            setSearchQuery('')
        }
    }

    return (
        <>
            {/* Global Announcement Bar */}
            <div className="w-full bg-[#FFD700] text-black py-1.5 px-4 text-center text-xs sm:text-sm font-semibold tracking-wide sm:tracking-wider z-50 relative flex items-center justify-center">
                <span>Free shipping for orders above 100 AED</span>
            </div>

            {/* Main Header */}
            <header
                className={`sticky top-0 z-40 w-full transition-all duration-300 ease-in-out bg-black text-white ${isVisible ? 'translate-y-0' : '-translate-y-full'
                    } ${isScrolled ? 'shadow-md py-2' : 'py-4'}`}
            >
                <div className="container mx-auto px-4 flex justify-between items-center">
                    {/* Mobile Menu Icon */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu size={24} />
                    </button>

                    {/* Logo & Tagline */}
                    <Link to="/" className="flex items-center justify-center space-x-3">
                        <img src={logo} alt="Duabooo logo" className="h-12 md:h-14 w-auto object-contain" />
                        <div className="flex flex-col">
                            <span className="text-3xl font-bold tracking-widest text-[#FFD700] font-brand">Duabooo</span>
                            <span className="text-xs md:text-sm text-brand-mint-light tracking-wide italic">Let's Giggle, Wiggle, Snuggle</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex space-x-8 text-base font-medium items-center">
                        <Link to="/" className="hover:text-brand-mint transition">Home</Link>

                        {/* Shop Dropdown */}
                        <div className="relative group py-2">
                            <button className="flex items-center hover:text-brand-mint transition cursor-pointer">
                                Shop <ChevronDown size={14} className="ml-1" />
                            </button>
                            <div className="absolute top-full left-0 w-64 bg-white text-black shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col pt-2 pb-2 z-50 rounded-b-md border-t-2 border-brand-mint">
                                {CATEGORIES.map(cat => (
                                    <Link
                                        key={cat}
                                        to={`/category/${encodeURIComponent(cat)}`}
                                        className="px-6 py-3 hover:bg-gray-50 hover:text-brand-gold transition text-sm font-semibold border-b border-gray-100 last:border-0 uppercase tracking-wide"
                                    >
                                        {cat}
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <Link to="/about" className="hover:text-brand-mint transition">About Us</Link>
                        <Link to="/founder-message" className="hover:text-brand-mint transition">Founder's Message</Link>
                        <Link to="/vision-mission" className="hover:text-brand-mint transition">Vision & Mission</Link>
                    </nav>

                    {/* Icons Context */}
                    <div className="flex items-center space-x-4 relative">
                        <form
                            onSubmit={handleSearchSubmit}
                            className={`flex items-center transition-all duration-300 absolute right-12 bg-gray-900 rounded-full overflow-hidden ${isSearchOpen ? 'w-48 sm:w-64 opacity-100 px-3 py-1 ring-1 ring-brand-mint' : 'w-0 opacity-0 px-0'}`}
                        >
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className={`w-full bg-transparent border-none outline-none text-white text-sm placeholder-gray-400 ${isSearchOpen ? 'visible' : 'invisible'}`}
                            />
                        </form>
                        <button
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                            className="p-2 hover:text-brand-mint transition relative z-10 bg-black/50 rounded-full"
                        >
                            {isSearchOpen ? <X size={20} /> : <Search size={20} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black z-50 lg:hidden"
                            onClick={() => setIsMobileMenuOpen(false)}
                        />
                        <motion.div
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'tween', duration: 0.3 }}
                            className="fixed inset-y-0 left-0 w-3/4 max-w-sm bg-white z-50 shadow-xl flex flex-col lg:hidden"
                        >
                            <div className="p-4 flex justify-between items-center border-b">
                                <div className="flex flex-col">
                                    <div className="flex items-center space-x-2">
                                        <img src={logo} alt="Duabooo logo" className="h-8 w-auto object-contain" />
                                        <span className="text-xl font-bold tracking-widest text-[#FFD700] font-brand">Duabooo</span>
                                    </div>
                                    <span className="text-[10px] text-gray-500 tracking-wide italic mt-1 ml-10">Let's Giggle, Wiggle, Snuggle</span>
                                </div>
                                <button onClick={() => setIsMobileMenuOpen(false)}>
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="flex flex-col p-4 space-y-4 overflow-y-auto pb-24">
                                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Home</Link>

                                <div className="flex flex-col space-y-2 mt-2">
                                    <span className="text-sm font-bold text-gray-400 uppercase tracking-wider">Shop</span>
                                    <div className="flex flex-col pl-4 space-y-4 border-l-2 border-gray-100 py-2">
                                        {CATEGORIES.map(cat => (
                                            <Link
                                                key={cat}
                                                to={`/category/${encodeURIComponent(cat)}`}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="text-gray-700 hover:text-brand-gold font-medium uppercase text-sm tracking-wide"
                                            >
                                                {cat}
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                <Link to="/about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium pt-2 border-t border-gray-100">About Us</Link>
                                <Link to="/founder-message" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Founder's Message</Link>
                                <Link to="/vision-mission" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-medium">Vision & Mission</Link>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    )
}
