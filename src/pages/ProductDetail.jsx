import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, ArrowLeft } from 'lucide-react'
import productsData from '../data/products.json'

export default function ProductDetail() {
    const { id } = useParams()

    const [product, setProduct] = useState(null)
    const [activeImage, setActiveImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState('')
    const [quantity, setQuantity] = useState(1)

    useEffect(() => {
        const found = productsData.find(p => p.id === id)
        if (found) {
            // Guarantee an images array exists for the gallery
            const productWithImages = {
                ...found,
                images: found.images || (found.image ? [found.image] : [
                    "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80",
                    "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80"
                ])
            }
            setProduct(productWithImages)
            if (productWithImages.sizes && productWithImages.sizes.length > 0) {
                setSelectedSize(productWithImages.sizes[0])
            }
        } else {
            setProduct(null)
        }
    }, [id])

    const handleWhatsAppPurchase = () => {
        if (!product) return;
        const phoneNumber = "971505713025" // Official Duabooo Number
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

    if (!product) {
        return (
            <div className="container mx-auto px-4 py-32 text-center min-h-[60vh]">
                <h2 className="text-3xl font-bold mb-6">Product Not Found</h2>
                <Link to="/" className="text-brand-gold hover:text-brand-gold-dark flex items-center justify-center gap-2 font-semibold">
                    <ArrowLeft size={20} /> Return to Home
                </Link>
            </div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 py-12 min-h-screen"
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
