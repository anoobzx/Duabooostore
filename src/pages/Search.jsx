import { useState, useEffect } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Search as SearchIcon } from 'lucide-react'
import Fuse from 'fuse.js'
import ProductCard from '../components/product/ProductCard'
import { useProducts } from '../context/ProductsContext'

export default function Search() {
    const { products: productsData, loading, error } = useProducts()
    const [results, setResults] = useState([])
    const location = useLocation()
    const query = new URLSearchParams(location.search).get('q') || ''

    useEffect(() => {
        if (!query.trim() || !productsData || productsData.length === 0) {
            setResults([])
            return
        }

        const fuse = new Fuse(productsData, {
            keys: [
                'name',
                'category',
                'description',
                { name: 'key_features', weight: 0.5 },
                { name: 'brand', weight: 0.5 }
            ],
            threshold: 0.4,
            ignoreLocation: true,
        })

        const fuseResults = fuse.search(query)
        setResults(fuseResults.map(result => result.item))
    }, [query, productsData])

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-4 py-12 min-h-screen"
        >
            <div className="mb-8">
                <Link to="/" className="inline-flex items-center text-sm text-gray-500 hover:text-black transition">
                    <ArrowLeft size={16} className="mr-2" /> Back to Home
                </Link>
            </div>

            <div className="mb-12 border-b pb-6">
                <h1 className="text-3xl md:text-4xl font-light tracking-[0.2em] text-gray-900 flex items-center gap-4" style={{ fontFamily: "'Playfair Display', 'Georgia', serif" }}>
                    <SearchIcon size={32} className="text-brand-gold" />
                    SEARCH RESULTS
                </h1>
                {query ? (
                    <p className="mt-4 text-gray-600">
                        Showing results for <span className="font-bold">"{query}"</span> ({results.length})
                    </p>
                ) : (
                    <p className="mt-4 text-gray-600">
                        Please enter a search term to find products.
                    </p>
                )}
            </div>

            {loading ? (
                <div className="text-center py-24 flex flex-col items-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-gold"></div>
                    <p className="mt-6 text-gray-500 font-medium">Loading catalog...</p>
                </div>
            ) : results.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                    {results.map((product) => (
                        <ProductCard key={product.id} {...product} />
                    ))}
                </div>
            ) : query ? (
                <div className="text-center py-24 bg-gray-50 flex flex-col items-center">
                    <h3 className="text-xl font-medium text-gray-500 mb-2">No items found</h3>
                    <p className="text-gray-400">Try checking your spelling or using broader search terms.</p>
                </div>
            ) : null}
        </motion.div>
    )
}
