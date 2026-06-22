import { Send } from "lucide-react";
import { RollingText } from "./RollingText";
import { PioneerCodeToggle } from "./PioneerCodeToggle";
import { MagneticButton } from "../shared/MagneticButton";

const inputClass =
  "w-full border-b border-chrome/30 bg-transparent py-2 font-display text-lg uppercase tracking-widest text-offwhite outline-none transition-colors placeholder:text-chrome/30 focus:border-crimson focus:shadow-[0_1px_8px_#E10600]";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col bg-void md:flex-row"
    >
      <div className="flex h-[40vh] w-full items-center justify-center border-b border-chrome/10 px-6 py-12 md:h-auto md:w-1/2 md:border-r md:border-b-0">
        <RollingText />
      </div>

      <div className="flex w-full flex-col justify-center px-6 py-16 md:w-1/2 md:px-16">
        <p className="mb-3 font-display text-sm uppercase tracking-[0.4em] text-crimson">
          Get In Touch
        </p>
        <h2 className="font-display text-4xl uppercase text-offwhite md:text-5xl">
          Start Your Build
        </h2>

        <form
          action="https://api.web3forms.com/submit"
          method="POST"
          className="mt-10 flex flex-col gap-8"
        >
          <input type="hidden" name="access_key" value="75b3a2a7-ad99-4132-ab1c-8455b8f9836f" />
          <input type="text" name="name" required placeholder="YOUR NAME" className={inputClass} />
          <input type="tel" name="phone" placeholder="PHONE NUMBER" className={inputClass} />
          <input type="email" name="email" required placeholder="EMAIL" className={inputClass} />

          <MagneticButton
            type="submit"
            className="mt-2 flex w-fit items-center gap-3 rounded-full border border-offwhite/30 px-8 py-4 font-display text-sm uppercase tracking-widest text-offwhite transition-colors hover:border-crimson hover:text-crimson"
          >
            Send
            <Send size={16} />
          </MagneticButton>
        </form>

        <PioneerCodeToggle />
      </div>
    </section>
  );
}
