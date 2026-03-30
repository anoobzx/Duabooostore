import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import ProductCard from '../components/product/ProductCard'
import { useProducts } from '../context/ProductsContext'

export default function Category() {
    const { categoryName } = useParams()
    const { products: productsData, loading, error } = useProducts()
    const [filteredProducts, setFilteredProducts] = useState([])
    const [sortBy, setSortBy] = useState('featured')

    // Optional: Decode URI component if category names contain spaces or special chars
    const decodedCategoryName = decodeURIComponent(categoryName)

    useEffect(() => {
        if (!productsData || productsData.length === 0) return;

        let matches = []
        if (decodedCategoryName.toLowerCase() === 'new in') {
            // Get all valid new items
            const newItems = productsData.filter(p => p.isNew && !p.isPj)
            // Shuffle them randomly and pick 10
            matches = [...newItems].sort(() => 0.5 - Math.random()).slice(0, 10)
        } else {
            // Filter the main database for products matching this exact category string
            matches = productsData.filter(
                p => p.category && p.category.toLowerCase() === decodedCategoryName.toLowerCase()
            )
        }
        setFilteredProducts(matches)
    }, [decodedCategoryName, productsData])

    const handleSortChange = (e) => {
        const sortType = e.target.value
        setSortBy(sortType)

        const sorted = [...filteredProducts]
        if (sortType === 'price-low') {
            sorted.sort((a, b) => a.price - b.price)
        } else if (sortType === 'price-high') {
            sorted.sort((a, b) => b.price - a.price)
        } else if (sortType === 'newest') {
            sorted.sort((a, b) => (b.isNew === true ? 1 : 0) - (a.isNew === true ? 1 : 0))
        }
        setFilteredProducts(sorted)
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 py-12 min-h-screen"
        >
            {/* Breadcrumb / Nav */}
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-black transition">
                    <ArrowLeft size={16} className="mr-2" /> Back to Home
                </Link>
            </div>

            {/* Header section */}
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b pb-6">
                <div>
                    <h1 className="text-4xl md:text-5xl font-light tracking-[0.2em] uppercase text-gray-900" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                        {decodedCategoryName}
                    </h1>
                </div>

                <div className="mt-6 md:mt-0 flex items-center space-x-3">
                    <span className="text-sm font-medium text-gray-600">Sort by:</span>
                    <select
                        value={sortBy}
                        onChange={handleSortChange}
                        className="border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:border-black cursor-pointer bg-white"
                    >
                        <option value="featured">Featured</option>
                        <option value="newest">Newest Arrivals</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Product Grid */}
            {loading ? (
                <div className="text-center py-24 flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-gold"></div>
                    <p className="mt-6 text-gray-500 font-medium">Loading collection...</p>
                </div>
            ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                    {filteredProducts.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-24 bg-gray-50">
                    <h3 className="text-xl font-medium text-gray-500">More styles coming soon!</h3>
                    <p className="text-gray-400 mt-2">We are currently updating our {decodedCategoryName} collection.</p>
                </div>
            )}
        </motion.div>
    )
}
