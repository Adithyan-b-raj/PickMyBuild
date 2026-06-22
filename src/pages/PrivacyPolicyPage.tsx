import { motion } from "framer-motion";

export function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="font-display text-4xl md:text-6xl uppercase tracking-tighter mb-12">
          Privacy <span className="text-crimson">Policy</span>
        </h1>

        <div className="space-y-8 font-body text-chrome/80 leading-relaxed">
          <section>
            <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">1. Introduction</h2>
            <p>
              Welcome to PickMyBuild. We respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights and how the law protects you.
            </p>
          </section>

          <section>
            <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">2. Data We Collect</h2>
            <p>
              We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:
            </p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li><strong>Identity Data:</strong> includes first name, last name.</li>
              <li><strong>Contact Data:</strong> includes email address, telephone numbers, and shipping address.</li>
              <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of products you have purchased from us.</li>
              <li><strong>Technical Data:</strong> includes internet protocol (IP) address, browser type and version, time zone setting and location.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">3. How We Use Your Data</h2>
            <p>
              We use your data primarily to process and deliver your orders. We also use it to provide customer support, improve our website, and send you updates about your orders.
            </p>
          </section>

          <section>
            <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">4. Third-Party Sharing</h2>
            <p>
              We share your data with third parties only to the extent necessary to fulfill your orders:
            </p>
            <ul className="list-disc ml-6 mt-4 space-y-2">
              <li><strong>Suppliers:</strong> Our dropshipping partner (importerr.com) for fulfillment.</li>
              <li><strong>Couriers:</strong> For delivering your packages.</li>
              <li><strong>Payment Processors:</strong> To handle secure transactions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-offwhite font-display text-2xl uppercase mb-4 tracking-wide">5. Contact Us</h2>
            <p>
              If you have any questions about this privacy policy, please contact us at <strong>pickmybuild@gmail.com</strong>.
            </p>
          </section>
        </div>
      </motion.div>
    </div>
  );
}
