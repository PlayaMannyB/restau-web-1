"use client";

import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import Image from "next/image";
import { Link as ScrollLink } from "react-scroll";
import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section
      className="w-full relative pt-32 pb-16 md:pt-36 md:pb-20 xl:pt-36 xl:pb-24 overflow-hidden z-10"
      id="home"
    >
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 xl:grid-cols-12 items-center gap-12 xl:gap-8 xl:min-h-[600px]">
          <div className="xl:col-span-5 text-center xl:text-left relative z-10">
            <motion.p
              variants={fadeIn("down", 0.15)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="text-orange-light font-medium text-xs md:text-sm tracking-[0.14em] uppercase mb-5"
            >
              Metro Manila{" "}
              <span aria-hidden="true" className="mx-2 text-white/40">
                ·
              </span>{" "}
              Wood-Fired &amp; Filipino
            </motion.p>
            <motion.h1
              variants={fadeIn("down", 0.25)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="text-white mb-6"
            >
              A taste of local <br className="hidden sm:inline" /> flavours
            </motion.h1>
            <motion.p
              variants={fadeIn("down", 0.4)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="text-white/80 mb-10 max-w-lg mx-auto xl:max-w-[440px] xl:mx-0 text-[15px] md:text-base"
            >
              Philippine regional harvests meet open-fire craft. From morning
              sourdough pastries and Batangas barako espresso to evening coastal
              plates, every dish is prepared fresh to order.
            </motion.p>
            <motion.div
              variants={fadeIn("down", 0.5)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="flex items-center justify-center xl:justify-start"
            >
              <ScrollLink to="menu" smooth offset={-70} duration={500}>
                <Button>Explore Menu</Button>
              </ScrollLink>
            </motion.div>
          </div>

          <motion.div
            variants={fadeIn("up", 0.45)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="xl:col-span-7 flex justify-center xl:justify-end relative"
          >
            {/* Subtle warm spotlight behind the dark ceramic plate */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(242,161,56,0.10)_0%,rgba(19,26,38,0)_66%)]"
            />
            <Image
              src="/assets/aistudio/Gourmet_Tasting_Ring_on_Dark_Ceramic_e02d37c4.png"
              width={640}
              height={614}
              alt="Gourmet tasting ring plated on dark ceramic"
              priority
              className="relative z-10 w-full max-w-[360px] sm:max-w-[440px] xl:max-w-[580px] h-auto drop-shadow-[0_32px_48px_rgba(0,0,0,0.6)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
