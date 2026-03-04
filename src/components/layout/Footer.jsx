import { Link } from 'react-router-dom'
import { Facebook, Instagram, MessageCircle } from 'lucide-react'
import logo from '../../assets/Logo.png'

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-black to-gray-900 border-t border-gray-800 pt-16 pb-8 text-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div>
                        <div className="flex flex-col mb-6">
                            <div className="flex items-center space-x-3">
                                <img src={logo} alt="Duabooo logo" className="h-20 w-auto object-contain" />
                                <span className="text-3xl font-bold tracking-widest text-[#FFD700] font-brand">Duabooo</span>
                            </div>
                            <span className="text-sm text-brand-mint-dark tracking-wide italic mt-1">Let's Giggle, Wiggle, Snuggle</span>
                        </div>
                        <p className="text-gray-400 text-sm mb-6">
                            A modern kidswear brand blending comfort with timeless style. Crafted with care for playful days and special moments.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://www.instagram.com/duabooo_/" target="_blank" rel="noopener noreferrer" aria-label="Duabooo Instagram" className="text-gray-400 hover:text-brand-mint transition">
                                <Instagram size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/" className="hover:text-brand-mint transition">Home</Link></li>
                            <li><Link to="/about" className="hover:text-brand-mint transition">About Us</Link></li>
                            <li><Link to="/founder-message" className="hover:text-brand-mint transition">Founder's Message</Link></li>
                            <li><Link to="/vision-mission" className="hover:text-brand-mint transition">Vision & Mission</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-6">Information</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><Link to="/privacy-policy" className="hover:text-brand-mint transition">Privacy Policy</Link></li>
                            <li><Link to="/refund-policy" className="hover:text-brand-mint transition">Refund Policy</Link></li>
                            <li><Link to="/shipping-policy" className="hover:text-brand-mint transition">Shipping Policy</Link></li>
                            <li><Link to="/terms-of-service" className="hover:text-brand-mint transition">Terms of Service</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-6">Subscribe</h4>
                        <p className="text-sm text-gray-400 mb-4">
                            Sign up today and get 15% off your first code.
                        </p>
                        <div className="flex">
                            <input
                                type="email"
                                placeholder="Email address"
                                className="w-full px-4 py-2 bg-gray-800 border-none text-white focus:outline-none focus:ring-1 focus:ring-brand-mint placeholder-gray-500"
                            />
                            <button className="bg-brand-mint hover:bg-brand-mint-dark text-black px-4 py-2 font-medium transition">
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Duabooo. All Rights Reserved.</p>
                    <div className="mt-4 md:mt-0">
                        <select className="bg-transparent border-none text-gray-500 focus:outline-none focus:ring-0">
                            <option>United Arab Emirates (AED)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <a
                href="https://wa.me/971505713025"
                target="_blank"
                rel="noopener noreferrer"
                className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition hover:-translate-y-1 transform z-50 flex items-center justify-center"
                aria-label="Chat on WhatsApp"
            >
                <MessageCircle size={24} />
            </a>
        </footer >
    )
}
