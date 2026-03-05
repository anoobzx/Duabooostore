import { Link } from 'react-router-dom'

export default function ProductCard({ id, name, price, originalPrice, image, images, isNew, brand }) {
    const primaryImage = images && images.length > 0 ? images[0] : (image || `https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500&q=80&sig=${id}`);
    const hoverImage = images && images.length > 1 ? images[1] : primaryImage;

    return (
        <div className="bg-white p-4 shadow-sm group">
            <Link to={`/product/${id}`} className="block relative">
                <div className="aspect-[3/4] mb-4 overflow-hidden bg-gray-100 flex items-center justify-center relative">
                    {isNew && (
                        <span className="absolute top-2 left-2 bg-brand-mint text-xs px-2 py-1 font-bold z-10">NEW</span>
                    )}
                    <img
                        src={primaryImage}
                        className={`object-cover w-full h-full transition duration-500 absolute inset-0 ${hoverImage !== primaryImage ? 'group-hover:opacity-0' : 'group-hover:scale-105'}`}
                        alt={name}
                    />
                    {hoverImage !== primaryImage && (
                        <img
                            src={hoverImage}
                            className="object-cover w-full h-full transition duration-500 absolute inset-0 opacity-0 group-hover:opacity-100 group-hover:scale-105"
                            alt={`${name} alternative view`}
                        />
                    )}
                </div>
                <div className="text-sm text-gray-500 mb-1">{brand || 'Duabooo'}</div>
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
