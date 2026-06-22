import { motion } from "framer-motion";

export function ShippingPolicyPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-12">
                    Shipping & <span className="text-crimson">Delivery</span>
                </h1>

                <div className="space-y-8 font-body text-chrome/80 leading-relaxed">
                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">1. Shipping Methods</h2>
                        <div className="space-y-4 font-body">
                            <div className="border border-chrome/10 p-4 rounded bg-chrome/5">
                                <h3 className="text-offwhite font-display text-lg uppercase mb-1">Standard Shipping</h3>
                                <p>Direct shipping from our global supplier (importerr.com) to your address.</p>
                                <p className="text-crimson font-bold mt-1">Timeline: 14 - 17 Business Days</p>
                            </div>
                            <div className="border border-chrome/10 p-4 rounded bg-chrome/5">
                                <h3 className="text-offwhite font-display text-lg uppercase mb-1">Premium Shipping</h3>
                                <p>Products are imported to our facility first, where they undergo manual inspection and are repacked in premium, reinforced branded boxes.</p>
                                <p className="text-crimson font-bold mt-1">Timeline: 18 - 24 Business Days</p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">2. Tracking</h2>
                        <p>
                            Once your order is shipped, you will receive an email with a tracking number. Please allow 2-3 days for the tracking information to update once the order has been dispatched.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">3. Shipping Regions</h2>
                        <p>
                            We currently ship to all major locations across India. Some remote areas may experience slight delays depending on courier availability.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">4. Customs & Duties</h2>
                        <p>
                            For Standard Shipping, any local customs duties or taxes (if applicable) are the responsibility of the customer. For Premium Shipping, these are typically handled by us during the import phase.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
}
