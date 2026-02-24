import { Link } from 'react-router-dom'

export default function ProductCard({ id, name, price, originalPrice, image, isNew }) {
    return (
        <div className="bg-white p-4 shadow-sm group">
            <Link to={`/product/${id}`} className="block relative">
                <div className="aspect-[3/4] mb-4 overflow-hidden bg-gray-100 flex items-center justify-center relative">
                    {isNew && (
                        <span className="absolute top-2 left-2 bg-brand-mint text-xs px-2 py-1 font-bold z-10">NEW</span>
                    )}
                    <img
                        src={image || `https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500&q=80&sig=${id}`}
                        className="object-cover w-full h-full group-hover:scale-105 transition duration-500"
                        alt={name}
                    />
                </div>
                <div className="text-sm text-gray-500 mb-1">Duabooo</div>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2">{name}</h3>
                <div className="flex items-center space-x-2">
                    {originalPrice && (
                        <span className="text-gray-400 line-through text-sm">AED {originalPrice}</span>
                    )}
                    <span className="text-brand-gold font-bold">AED {price}</span>
                </div>
            </Link>
        </div>
    )
}
