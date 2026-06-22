import { motion } from "framer-motion";
import { Mail, Phone, Clock, MapPin } from "lucide-react";

export function ContactPage() {
    return (
        <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-12">
                    Contact <span className="text-crimson">Us</span>
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-10">
                        <p className="font-body text-chrome/80 text-lg leading-relaxed">
                            Have questions about a build? Need help with an order? We're here to help you get the best collectibles.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-crimson/10 rounded-lg text-crimson">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-display text-offwhite uppercase tracking-wide">Email</h3>
                                    <p className="text-chrome/80">pickmybuild@gmail.com</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-crimson/10 rounded-lg text-crimson">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-display text-offwhite uppercase tracking-wide">Phone</h3>
                                    <p className="text-chrome/80">+91 8590714966</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 text-chrome/40">
                                <div className="p-3 bg-chrome/5 rounded-lg">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-display uppercase tracking-wide">Office</h3>
                                    <p>Operating Online (Worldwide Shipping)</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="p-3 bg-crimson/10 rounded-lg text-crimson">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-display text-offwhite uppercase tracking-wide">Support Hours</h3>
                                    <p className="text-chrome/80">Mon - Sat: 9:30 AM - 6:00 PM IST</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-chrome/5 border border-chrome/10 p-8 rounded-xl backdrop-blur-sm">
                        <form action="https://api.web3forms.com/submit" method="POST" className="space-y-6">
                            <input type="hidden" name="access_key" value="75b3a2a7-ad99-4132-ab1c-8455b8f9836f" />

                            <div className="space-y-2">
                                <label className="font-display text-sm uppercase tracking-widest text-chrome">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    placeholder="Your Name"
                                    className="w-full bg-void border border-chrome/20 px-4 py-3 text-offwhite focus:outline-none focus:border-crimson transition-colors rounded"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="font-display text-sm uppercase tracking-widest text-chrome">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    required
                                    placeholder="your@email.com"
                                    className="w-full bg-void border border-chrome/20 px-4 py-3 text-offwhite focus:outline-none focus:border-crimson transition-colors rounded"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="font-display text-sm uppercase tracking-widest text-chrome">Message</label>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    placeholder="How can we help?"
                                    className="w-full bg-void border border-chrome/20 px-4 py-3 text-offwhite focus:outline-none focus:border-crimson transition-colors rounded resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-crimson text-void font-display uppercase tracking-widest py-4 hover:bg-crimson/90 transition-colors rounded"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
