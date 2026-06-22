import { motion } from "framer-motion";

export function TermsPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-12">
                    Terms & <span className="text-crimson">Conditions</span>
                </h1>

                <div className="space-y-8 font-body text-chrome/80 leading-relaxed">
                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">1. Agreement to Terms</h2>
                        <p>
                            By accessing our website at PickMyBuild, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">2. Use License</h2>
                        <p>
                            Permission is granted to temporarily download one copy of the materials (information or software) on PickMyBuild's website for personal, non-commercial transitory viewing only.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">3. Disclaimer</h2>
                        <p>
                            The materials on PickMyBuild's website are provided on an 'as is' basis. PickMyBuild makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">4. Governing Law</h2>
                        <p>
                            These terms and conditions are governed by and construed in accordance with the laws of <strong>India</strong> and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">5. Business Status</h2>
                        <p>
                            PickMyBuild is currently an unregistered business entity. All transactions are handled with the utmost transparency and commitment to customer satisfaction.
                        </p>
                    </section>
                </div>
            </motion.div>
        </div>
    );
}
