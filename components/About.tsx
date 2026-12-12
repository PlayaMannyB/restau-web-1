"use client";

import { useState } from "react";
import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import Image from "next/image";
import { Button } from "./ui/button";

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section
      className="w-full grid grid-cols-1 xl:grid-cols-2 gap-10 xl:gap-x-16 px-4 py-14 md:px-10 md:py-16 xl:p-0 items-stretch bg-white"
      id="about"
    >
      <motion.div
        variants={fadeIn("right", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="w-full xl:max-w-[640px] xl:ml-auto xl:px-12 xl:py-20 flex flex-col justify-center"
      >
        <p className="text-xs uppercase tracking-[0.14em] text-green font-semibold mb-3">
          Our Story &amp; Craft
        </p>
        <h2 className="font-lora text-[34px] md:text-[44px] xl:text-[50px] leading-[1.16] text-black mb-7">
          Let&apos;s Talk About Lasa
        </h2>
        <p className="mb-6 text-black/75">
          Born in Salcedo Village, Makati, Lasa Kitchen brings together
          early-morning sourdough baking and evening charcoal hearth cooking. We
          partner directly with smallholder farms in Benguet, Laguna dairies,
          and coastal fishers so every menu reflects the week&apos;s harvest.
        </p>
        <p className="mb-8 text-black/75">
          Our doughs ferment slowly for 48 hours using wild starters, while our
          stocks simmer overnight over embers—giving Filipino comfort flavours
          unmistakable depth, balance, and warmth.
        </p>

        {expanded && (
          <div className="mb-8 pt-6 border-t border-outline text-sm text-black/75 leading-relaxed space-y-4">
            <p>
              Every morning starts at 4:30 AM inside our Makati bakery, where
              naturally leavened bagels, country levain, and calamansi brioche
              are baked fresh before reaching our BGC and Tomas Morato dining
              rooms.
            </p>
            <p>
              By dusk, the open kitchen shifts to mangrove-charcoal seafood,
              hand-pleated mushroom dumplings, and Batangas barako infusions
              crafted for relaxed family-style tables.
            </p>
          </div>
        )}

        <div className="grid grid-cols-3 gap-6 py-6 mb-8 border-y border-outline">
          <div>
            <span className="font-lora text-2xl md:text-3xl font-bold text-black tabular-nums block">
              100%
            </span>
            <span className="text-xs text-grey">Philippine Farms</span>
          </div>
          <div>
            <span className="font-lora text-2xl md:text-3xl font-bold text-black tabular-nums block">
              48h
            </span>
            <span className="text-xs text-grey">Wild Ferment</span>
          </div>
          <div>
            <span className="font-lora text-2xl md:text-3xl font-bold text-black tabular-nums block">
              3
            </span>
            <span className="text-xs text-grey">Manila Kitchens</span>
          </div>
        </div>

        <Button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
        >
          {expanded ? "Show less" : "Read more"}
        </Button>
      </motion.div>

      <motion.div
        variants={fadeIn("left", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="w-full h-full"
      >
        <div className="overflow-hidden rounded-sm xl:rounded-none h-full">
          <Image
            src="/about/img.png"
            width={705}
            height={771}
            alt="Chef preparing dishes inside the Lasa Kitchen open kitchen"
            className="w-full h-[360px] md:h-[460px] xl:h-full xl:max-h-[760px] object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
