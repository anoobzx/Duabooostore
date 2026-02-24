import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function ProductDetail() {
    const { id } = useParams()

    // Dummy data
    const product = {
        id: id || '1',
        name: "Boys 4 Pc Set Waistcoat, Shirt, Shorts & Bow Tie Set",
        price: 185,
        originalPrice: 220,
        images: [
            "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80",
            "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80"
        ],
        sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
        description: "A complete formal set for your little one. Includes a tailored waistcoat, a crisp white shirt, comfortable shorts, and a matching bow tie. Perfect for special occasions and weddings."
    }

    const [activeImage, setActiveImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState(product.sizes[0])
    const [quantity, setQuantity] = useState(1)

    const handleWhatsAppPurchase = () => {
        const phoneNumber = "971501234567" // Placeholder UAE number
        const message = `Hi Duabooo, I would like to buy:
Product: ${product.name}
Size: ${selectedSize}
Quantity: ${quantity}
Price: AED ${product.price}
Link: ${window.location.href}
    `
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        window.open(whatsappUrl, '_blank')
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 py-12"
        >
            <div className="flex flex-col md:flex-row gap-12">

                {/* Image Gallery */}
                <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
                    <div className="flex md:flex-col gap-4 overflow-x-auto md:w-24">
                        {product.images.map((img, idx) => (
                            <button
                                key={idx}
                                onClick={() => setActiveImage(idx)}
                                className={`border-2 ${activeImage === idx ? 'border-brand-gold' : 'border-transparent'} flex-shrink-0 w-20 aspect-[3/4] overflow-hidden`}
                            >
                                <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                            </button>
                        ))}
                    </div>
                    <div className="w-full bg-gray-50 aspect-[3/4] relative">
                        <span className="absolute top-4 left-4 bg-white/80 px-3 py-1 text-sm font-bold z-10 rounded-full">
                            {activeImage + 1} / {product.images.length}
                        </span>
                        <img
                            src={product.images[activeImage]}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="w-full md:w-1/2 flex flex-col pt-4">
                    <div className="text-sm tracking-widest text-brand-mint-dark font-bold mb-2">DUABOOO</div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

                    <div className="flex items-center space-x-4 mb-8">
                        <span className="text-2xl font-bold text-brand-gold">AED {product.price}</span>
                        {product.originalPrice && (
                            <span className="text-lg text-gray-400 line-through">AED {product.originalPrice}</span>
                        )}
                    </div>

                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-semibold">Size</span>
                            <button className="text-sm underline text-gray-500 hover:text-black">Size Guide</button>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            {product.sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-4 py-2 border rounded-full text-sm font-medium transition ${selectedSize === size
                                            ? 'border-brand-gold bg-brand-gold text-white'
                                            : 'border-gray-300 hover:border-gray-900 text-gray-700'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-8">
                        <span className="font-semibold block mb-4">Quantity</span>
                        <div className="flex items-center border border-gray-300 w-max rounded-full">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-4 py-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-l-full"
                            >-</button>
                            <span className="px-4 py-2 w-12 text-center font-medium">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-4 py-2 text-gray-600 hover:text-black hover:bg-gray-100 rounded-r-full"
                            >+</button>
                        </div>
                    </div>

                    {/* WhatsApp Buy Button */}
                    <button
                        onClick={handleWhatsAppPurchase}
                        className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-full font-bold text-lg flex items-center justify-center gap-3 transition shadow-lg shadow-green-200 mb-8"
                    >
                        <MessageCircle size={24} />
                        Buy on WhatsApp
                    </button>

                    <div className="prose prose-sm text-gray-600">
                        <h3 className="text-black font-semibold mb-2">Description</h3>
                        <p>{product.description}</p>
                    </div>

                </div>
            </div>
        </motion.div>
    )
}
