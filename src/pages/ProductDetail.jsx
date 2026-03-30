import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { MessageCircle, ArrowLeft } from 'lucide-react'
import { useProducts } from '../context/ProductsContext'

export default function ProductDetail() {
    const { id } = useParams()
    const { products: productsData, loading, error } = useProducts()

    const [product, setProduct] = useState(null)
    const [activeImage, setActiveImage] = useState(0)
    const [selectedSize, setSelectedSize] = useState('')
    const [quantity, setQuantity] = useState(1)

    useEffect(() => {
        const found = productsData.find(p => p.id === id)
        if (found) {
            // Guarantee an images array exists for the gallery
            let imagesArray = []
            if (Array.isArray(found.images)) {
                imagesArray = found.images
            } else if (found.images && typeof found.images === 'object') {
                imagesArray = Object.values(found.images)
            } else if (found.image) {
                imagesArray = [found.image]
            } else {
                imagesArray = [
                    "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80",
                    "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=800&q=80"
                ]
            }

            const productWithImages = {
                ...found,
                images: imagesArray
            }
            setProduct(productWithImages)
            if (productWithImages.sizes && productWithImages.sizes.length > 0) {
                setSelectedSize(productWithImages.sizes[0])
            }
        } else {
            setProduct(null)
        }
    }, [id, productsData])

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

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-32 text-center min-h-[60vh] flex flex-col items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-gold"></div>
                <p className="mt-6 text-gray-500 font-medium">Loading product details...</p>
            </div>
        )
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
                <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-6">
                    {/* Thumbnails (Only show if >1 image ) */}
                    {product.images.length > 1 && (
                        <div className="flex md:flex-col gap-3 overflow-x-auto md:w-24 pb-2 md:pb-0 scrollbar-hide">
                            {product.images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setActiveImage(idx)}
                                    className={`border-2 ${activeImage === idx ? 'border-brand-gold' : 'border-transparent'} flex-shrink-0 w-20 rounded-md aspect-[3/4] overflow-hidden transition hover:opacity-80`}
                                >
                                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Main Image */}
                    <div className="w-full bg-gray-50 relative flex items-center justify-center rounded-xl overflow-hidden" style={{ maxHeight: '65vh' }}>
                        {product.images.length > 1 && (
                            <span className="absolute top-4 left-4 bg-white/90 px-3 py-1 text-sm font-bold z-10 rounded-full shadow-sm">
                                {activeImage + 1} / {product.images.length}
                            </span>
                        )}
                        <img
                            src={product.images[activeImage]}
                            alt={product.name}
                            className="max-h-full max-w-full object-contain"
                            style={{ maxHeight: '65vh' }}
                        />
                    </div>
                </div>

                {/* Product Info */}
                <div className="w-full md:w-1/2 flex flex-col pt-4">
                    <div className="text-sm tracking-widest text-brand-mint-dark font-bold mb-2 uppercase">{product.brand || 'DUABOOO'}</div>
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
                            {product.sizes && product.sizes.map(size => (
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

                    <div className="mt-8 space-y-4">
                        {product.description && (
                            <div className="prose prose-sm text-gray-600 mb-6">
                                <h3 className="text-black font-semibold mb-2">Description</h3>
                                <p>{product.description}</p>
                            </div>
                        )}

                        {product.key_features && (
                            <details className="group border-b border-gray-200 pb-4" open>
                                <summary className="flex justify-between items-center font-semibold cursor-pointer list-none">
                                    <span>Key Features</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-3 whitespace-pre-line text-sm leading-relaxed">
                                    {product.key_features}
                                </div>
                            </details>
                        )}

                        {product.care_instructions && (
                            <details className="group border-b border-gray-200 pb-4">
                                <summary className="flex justify-between items-center font-semibold cursor-pointer list-none">
                                    <span>Care Instructions</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-3 whitespace-pre-line text-sm leading-relaxed">
                                    {product.care_instructions}
                                </div>
                            </details>
                        )}

                        {product.fabrics && (
                            <details className="group border-b border-gray-200 pb-4">
                                <summary className="flex justify-between items-center font-semibold cursor-pointer list-none">
                                    <span>Fabrics & Materials</span>
                                    <span className="transition group-open:rotate-180">
                                        <svg fill="none" height="24" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                                    </span>
                                </summary>
                                <div className="text-gray-600 mt-3 whitespace-pre-line text-sm leading-relaxed">
                                    {product.fabrics}
                                </div>
                            </details>
                        )}
                    </div>

                </div>
            </div>
        </motion.div>
    )
}
