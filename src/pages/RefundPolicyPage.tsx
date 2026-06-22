import { motion } from "framer-motion";

export function RefundPolicyPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-12">
                    Refunds & <span className="text-crimson">Cancellation</span>
                </h1>

                <div className="space-y-8 font-body text-chrome/80 leading-relaxed">
                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">1. Damaged or Incorrect Items</h2>
                        <p>
                            Due to our dropshipping model, we have a strict reporting window. You must notify us of any damaged or incorrect items within <strong>48 hours of delivery</strong>.
                        </p>
                        <p className="mt-2 font-bold text-crimson italic">
                            Please include clear photo or video proof of the issue in your report.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">2. Collectibles Clause</h2>
                        <p>
                            For brick-based sets and other collectibles: If the internal sealed bags are torn, opened, or if the brackets/bricks are mixed up, we <strong>cannot</strong> accept returns or replacements. All internal packaging must remain factory-sealed.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">3. Return Window</h2>
                        <p>
                            Once a return request is approved, items must be shipped back within <strong>5 business days</strong>. Items must be in their original, unopened outer packaging.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">4. Shipping Costs</h2>
                        <p>
                            The customer is responsible for paying the return shipping costs. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">5. Final Sale</h2>
                        <p>
                            Given the nature of dropshipping, all sales are final. We do not accept returns for "change of mind" or buyer's remorse.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
}
