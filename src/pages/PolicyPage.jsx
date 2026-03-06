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
                    {title === 'Privacy Policy' ? (
                        <div className="space-y-6">
                            <p><strong>Last Updated: 2026</strong></p>
                            <p>
                                At Duabooo, we respect your privacy and protect your personal data according to UAE Federal Decree‑Law No. 45 of 2021 on Personal Data Protection (PDPL).
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Information We Collect</h3>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Name, email, phone, billing & shipping address</li>
                                <li>Order and payment details</li>
                                <li>Website usage data (cookies, IP address)</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">How We Use Your Data</h3>
                            <p>We use your information to:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Process and deliver orders</li>
                                <li>Communicate about purchases or inquiries</li>
                                <li>Improve our website and services</li>
                                <li>Send promotional offers (only if you opt in)</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Sharing & Security</h3>
                            <p>
                                We do not sell your data. Trusted service providers like payment processors or delivery partners may access your data only to provide their services. We implement measures to protect your information from misuse or unauthorized access.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Your Rights</h3>
                            <p>
                                You can request access, correction, or deletion of your personal data under UAE PDPL by contacting us.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Contact</h3>
                            <ul className="space-y-1">
                                <li><strong>Duabooo</strong></li>
                                <li>Email: support@duabooo.com</li>
                                <li>Website: duabooo.com</li>
                            </ul>
                        </div>
                    ) : title === 'Refund Policy' ? (
                        <div className="space-y-6">
                            <p><strong>Last Updated: 2026</strong></p>
                            <p>
                                At Duabooo, customer satisfaction is important to us. As a seller of Duabooo clothing, we aim to provide a smooth shopping experience while complying with UAE Federal Law No. 15 of 2020 on Consumer Protection.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Returns</h3>
                            <p>Customers may request a return within 7 days of receiving the order if:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>The item is unused and unworn</li>
                                <li>The item is in original condition with tags attached</li>
                                <li>The item is returned in its original packaging</li>
                            </ul>
                            <p>Items that do not meet these conditions may not be eligible for return.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Non-Returnable Items</h3>
                            <p>The following items cannot be returned:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Worn or used clothing</li>
                                <li>Items without original tags</li>
                                <li>Items damaged after delivery</li>
                                <li>Final sale or discounted items (if marked as non-returnable)</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Refunds</h3>
                            <p>
                                Once the returned item is received and inspected, we will notify you regarding approval of the refund.
                            </p>
                            <p>If approved:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>Refunds will be processed to the original payment method within 7–14 business days.</li>
                            </ul>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Exchanges</h3>
                            <p>
                                If you received a defective or incorrect item, please contact us within 48 hours of delivery. We will arrange a replacement if available.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Return Shipping</h3>
                            <p>
                                Customers may be responsible for return shipping costs unless the item received was defective or incorrect.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Contact Us</h3>
                            <p>For return or refund requests, please contact:</p>
                            <ul className="space-y-1">
                                <li><strong>Duabooo Customer Support</strong></li>
                                <li>Email: support@duabooo.com</li>
                                <li>Website: duabooo.com</li>
                            </ul>
                        </div>
                    ) : title === 'Shipping Policy' ? (
                        <div className="space-y-6">
                            <p><strong>Last Updated: 2026</strong></p>
                            <p>
                                At Duabooo, we aim to deliver your orders quickly and safely. This Shipping Policy explains how we process and deliver orders placed on duabooo.com.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Order Processing</h3>
                            <p>
                                All orders are processed within 1–3 business days after payment confirmation. Orders are not processed or shipped on weekends or public holidays.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Shipping Time</h3>
                            <p>Estimated delivery times:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li><strong>UAE:</strong> 2–5 business days</li>
                                <li><strong>GCC Countries:</strong> 5–10 business days</li>
                                <li><strong>International:</strong> 7–14 business days</li>
                            </ul>
                            <p>Delivery times may vary depending on the shipping destination and courier services.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Shipping Fees</h3>
                            <p>
                                Shipping fees are calculated at checkout based on your location and selected shipping method.
                            </p>
                            <p>From time to time, Duabooo may offer free shipping promotions on selected orders.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Order Tracking</h3>
                            <p>
                                Once your order is shipped, you will receive a confirmation email with tracking details to monitor the status of your delivery.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Delivery Delays</h3>
                            <p>
                                While we aim to deliver orders within the estimated timeframes, Duabooo is not responsible for delays caused by courier services, customs procedures, or unforeseen circumstances.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Incorrect Address</h3>
                            <p>
                                Please ensure that your shipping address is accurate. Duabooo cannot be responsible for orders shipped to an incorrect address provided by the customer.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Contact Us</h3>
                            <p>For questions regarding shipping, please contact us:</p>
                            <ul className="space-y-1">
                                <li><strong>Duabooo</strong></li>
                                <li>Email: support@duabooo.com</li>
                                <li>Website: duabooo.com</li>
                            </ul>
                        </div>
                    ) : title === 'Terms of Service' ? (
                        <div className="space-y-6">
                            <p><strong>Last Updated: 2026</strong></p>
                            <p>
                                Welcome to Duabooo. These Terms of Service (“Terms”) govern your use of our website duabooo.com and the purchase of products from our online store. By accessing or using our website, you agree to comply with these Terms.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Use of Our Website</h3>
                            <p>By using this website, you confirm that:</p>
                            <ul className="list-disc pl-5 space-y-2">
                                <li>You are at least 18 years old or using the website with parental or guardian consent.</li>
                                <li>You will provide accurate and complete information when placing orders.</li>
                                <li>You will not use the website for illegal or unauthorized purposes.</li>
                            </ul>
                            <p>We reserve the right to refuse service or cancel orders if these Terms are violated.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Products and Pricing</h3>
                            <p>
                                We strive to ensure that all product descriptions, images, and prices displayed on our website are accurate. However, Duabooo reserves the right to correct errors, update information, or change prices at any time without prior notice.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Orders and Payments</h3>
                            <p>
                                When placing an order, you agree to provide valid payment details. All orders are subject to availability and confirmation of payment.
                            </p>
                            <p>Duabooo reserves the right to cancel or refuse any order if fraud or unauthorized activity is suspected.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Shipping and Delivery</h3>
                            <p>
                                Delivery times and shipping conditions are described in our Shipping Policy. While we aim to deliver orders within estimated timeframes, delays may occur due to factors beyond our control.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Returns and Refunds</h3>
                            <p>
                                Returns and refunds are handled according to our Refund & Return Policy available on our website.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Intellectual Property</h3>
                            <p>
                                All content on duabooo.com, including logos, images, product designs, graphics, and text, is the property of Duabooo and is protected by intellectual property laws.
                            </p>
                            <p>You may not copy, reproduce, or use any content without written permission.</p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Limitation of Liability</h3>
                            <p>
                                Duabooo is not liable for any indirect, incidental, or consequential damages arising from the use of our website or products, except where required by applicable law.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Privacy</h3>
                            <p>
                                Your use of our website is also governed by our Privacy Policy, which explains how we collect and protect your personal information.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Changes to These Terms</h3>
                            <p>
                                Duabooo reserves the right to update or modify these Terms at any time. Changes will be posted on this page with an updated revision date.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Governing Law</h3>
                            <p>
                                These Terms are governed by the laws and regulations of the United Arab Emirates, including UAE Federal Law No. 15 of 2020 on Consumer Protection.
                            </p>

                            <h3 className="text-xl font-semibold text-gray-800 pt-4">Contact Us</h3>
                            <p>If you have any questions about these Terms, please contact us:</p>
                            <ul className="space-y-1">
                                <li><strong>Duabooo</strong></li>
                                <li>Email: support@duabooo.com</li>
                                <li>Website: duabooo.com</li>
                            </ul>
                        </div>
                    ) : (
                        <>
                            <p>
                                This is the official {title} for Duabooo. Policy text will be updated shortly according to UAE and international commercial regulations.
                            </p>
                            <p>
                                For any urgent inquiries regarding our policies, please contact us directly via our official WhatsApp support channel.
                            </p>
                        </>
                    )}
                </div>
            </div>
        </motion.div>
    )
}
