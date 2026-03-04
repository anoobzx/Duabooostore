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
                className="text-center md:text-left max-w-5xl mx-auto mb-20 p-8 md:p-12 bg-gray-50 rounded-2xl shadow-sm"
            >
                <h2 className="text-sm font-bold tracking-widest text-brand-mint-dark mb-6 text-center">OUR VISION</h2>
                <div className="space-y-6 text-gray-700 text-lg font-light leading-relaxed">
                    <p className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center leading-snug">
                        At Duabooo, our vision is to establish a globally recognized and highly respected children’s apparel brand, defined by excellence in quality, innovation, and trust.
                    </p>
                    <p>
                        We aspire to become a market leader in kidswear for ages 0–14, setting new standards in design, durability, and comfort. Our goal is to build a brand that represents integrity, consistency, and long-term value — earning the confidence of parents and the loyalty of families worldwide.
                    </p>
                    <p>
                        Through strategic growth, continuous innovation, and an unwavering commitment to quality, Duabooo aims to shape the future of children’s fashion with purpose and responsibility.
                    </p>
                </div>
            </motion.section>

            {/* Mission Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-5xl mx-auto mb-20"
            >
                <h2 className="text-sm font-bold tracking-widest text-brand-mint-dark mb-8 text-center">OUR MISSION</h2>
                <div className="space-y-8 text-gray-700 text-lg font-light leading-relaxed">
                    <p className="text-xl md:text-2xl font-medium text-gray-900 text-center">
                        Duabooo’s mission is to deliver premium-quality clothing for boys and girls aged 0 to 14, combining superior craftsmanship with modern design.
                    </p>

                    <div className="bg-white p-8 md:p-10 border border-gray-100 shadow-sm rounded-xl">
                        <p className="font-semibold text-gray-800 mb-6">We are committed to:</p>
                        <ul className="space-y-4">
                            <li className="flex items-start">
                                <span className="text-brand-gold mr-3 mt-1">✦</span>
                                <span>Maintaining the highest standards in fabric quality, safety, and durability</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-brand-gold mr-3 mt-1">✦</span>
                                <span>Offering a diverse and versatile product range for every stage of childhood</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-brand-gold mr-3 mt-1">✦</span>
                                <span>Ensuring comfort, functionality, and style in every garment</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-brand-gold mr-3 mt-1">✦</span>
                                <span>Operating with integrity, transparency, and customer-focused service</span>
                            </li>
                            <li className="flex items-start">
                                <span className="text-brand-gold mr-3 mt-1">✦</span>
                                <span>Building sustainable growth through innovation and operational excellence</span>
                            </li>
                        </ul>
                    </div>

                    <p className="text-center italic">
                        We believe that strong brands are built on trust, consistency, and performance. Duabooo is dedicated to becoming a benchmark in the children’s fashion industry by delivering exceptional value and creating lasting relationships with our customers and partners.
                    </p>
                </div>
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
