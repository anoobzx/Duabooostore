import { motion } from 'framer-motion'

export default function PolicyPage({ title }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="container mx-auto px-4 py-20 min-h-[60vh]"
        >
            <div className="max-w-4xl mx-auto space-y-8 bg-white p-8 md:p-12 shadow-sm rounded-lg border border-gray-100">
                <h1 className="text-3xl font-bold text-gray-900 border-b border-gray-100 pb-4">{title}</h1>
                <div className="prose prose-sm md:prose-base text-gray-600 font-light leading-relaxed">
                    <p>
                        This is the official {title} for Duabooo. Policy text will be updated shortly according to UAE and international commercial regulations.
                    </p>
                    <p>
                        For any urgent inquiries regarding our policies, please contact us directly via our official WhatsApp support channel.
                    </p>
                </div>
            </div>
        </motion.div>
    )
}
