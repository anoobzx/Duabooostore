import { motion } from 'framer-motion'
import { Heart, Star, Shield, Leaf } from 'lucide-react'

export default function VisionMission() {
    const values = [
        {
            icon: <Star size={32} className="text-brand-gold" />,
            title: 'Quality First',
            description: 'We source the finest materials to ensure every piece is gentle on the skin and built to last.'
        },
        {
            icon: <Heart size={32} className="text-brand-gold" />,
            title: 'Designed with Love',
            description: 'Every stitch, color, and pattern is chosen with the active, imaginative lifestyle of a child in mind.'
        },
        {
            icon: <Shield size={32} className="text-brand-gold" />,
            title: 'Trust & Safety',
            description: 'Our garments meet strict safety standards so you can have peace of mind while they play.'
        },
        {
            icon: <Leaf size={32} className="text-brand-gold" />,
            title: 'Sustainable Practices',
            description: 'We are committed to reducing our environmental footprint for the future of our children.'
        }
    ]

    return (
        <div className="container mx-auto px-4 py-20">

            {/* Vision Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-4xl mx-auto mb-20 p-12 bg-gray-50 rounded-2xl"
            >
                <h2 className="text-sm font-bold tracking-widest text-brand-mint-dark mb-4">OUR VISION</h2>
                <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8">
                    To be the leading choice for families who seek elegance without compromising on childhood comfort.
                </h3>
                <p className="text-gray-600 text-lg">
                    We envision a world where children's clothing is not just functional, but an expression of joy,
                    creativity, and the beautiful innocence of youth.
                </p>
            </motion.section>

            {/* Mission Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center max-w-4xl mx-auto mb-20"
            >
                <h2 className="text-sm font-bold tracking-widest text-brand-mint-dark mb-4">OUR MISSION</h2>
                <p className="text-xl text-gray-800 leading-relaxed font-medium">
                    "To craft high-quality, comfortable, and stylish kidswear that celebrates every milestone,
                    supports active play, and builds lasting memories for families."
                </p>
            </motion.section>

            {/* Core Values Grid */}
            <motion.section
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto"
            >
                {values.map((val, idx) => (
                    <div key={idx} className="bg-white p-8 shadow-sm border border-gray-100 hover:shadow-md transition text-center flex flex-col items-center group">
                        <div className="bg-brand-mint-light bg-opacity-30 p-4 rounded-full mb-6 group-hover:scale-110 transition duration-300">
                            {val.icon}
                        </div>
                        <h4 className="text-lg font-bold mb-3">{val.title}</h4>
                        <p className="text-gray-500 text-sm leading-relaxed">{val.description}</p>
                    </div>
                ))}
            </motion.section>

        </div>
    )
}
