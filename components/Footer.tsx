"use client";

import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import Link from "next/link";
import { Link as ScrollLink } from "react-scroll";
import BrandLogo from "./BrandLogo";
import { mapMarkers } from "@/data/mapMarkers";
import { useBranch } from "./BranchContext";

export default function Footer() {
  const { setSelectedBranchId } = useBranch();

  return (
    <motion.footer
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      className="w-full bg-footer bg-cover bg-no-repeat text-white pt-16 pb-4"
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col justify-between xl:flex-row gap-12 mb-12">
          <div className="xl:w-[280px]">
            <Link href="/" className="inline-block mb-4 hover:text-white">
              <BrandLogo />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Contemporary Filipino baking and wood-fired coastal dining across
              three neighborhood kitchens in Metro Manila.
            </p>
          </div>

          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-10">
            <div>
              <h4 className="font-lora text-lg font-semibold text-white mb-5">
                Explore
              </h4>
              <ul className="flex flex-col gap-y-3.5 text-sm">
                <li>
                  <ScrollLink
                    to="home"
                    smooth
                    offset={-50}
                    duration={500}
                    className="text-white/75 hover:text-orange-light transition-colors"
                  >
                    Home
                  </ScrollLink>
                </li>
                <li>
                  <ScrollLink
                    to="menu"
                    smooth
                    offset={-70}
                    duration={500}
                    className="text-white/75 hover:text-orange-light transition-colors"
                  >
                    Seasonal Menu
                  </ScrollLink>
                </li>
                <li>
                  <ScrollLink
                    to="reservation"
                    smooth
                    offset={-80}
                    duration={500}
                    className="text-white/75 hover:text-orange-light transition-colors"
                  >
                    Reservations
                  </ScrollLink>
                </li>
                <li>
                  <ScrollLink
                    to="about"
                    smooth
                    offset={-100}
                    duration={500}
                    className="text-white/75 hover:text-orange-light transition-colors"
                  >
                    Our Story
                  </ScrollLink>
                </li>
                <li>
                  <ScrollLink
                    to="contact"
                    smooth
                    offset={-60}
                    duration={500}
                    className="text-white/75 hover:text-orange-light transition-colors"
                  >
                    Locations
                  </ScrollLink>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-lora text-lg font-semibold text-white mb-5">
                Manila Kitchens
              </h4>
              <ul className="flex flex-col gap-y-4 text-sm">
                {mapMarkers.map((branch) => (
                  <li key={branch.id}>
                    <ScrollLink
                      to="contact"
                      smooth
                      offset={-60}
                      duration={500}
                      onClick={() => setSelectedBranchId(branch.id)}
                      className="text-white/90 hover:text-orange-light font-medium block transition-colors"
                    >
                      {branch.title} · {branch.neighborhood}
                    </ScrollLink>
                    <span className="text-xs text-white/55 block mt-0.5">
                      {branch.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-lora text-lg font-semibold text-white mb-5">
                Contact &amp; Hours
              </h4>
              <ul className="flex flex-col gap-y-3.5 text-sm text-white/75">
                <li>
                  <a
                    href="mailto:reservations@lasakitchen.ph"
                    className="text-white/80 hover:text-orange-light transition-colors"
                  >
                    reservations@lasakitchen.ph
                  </a>
                </li>
                <li className="tabular-nums">+63 2 8555 0148</li>
                <li className="text-xs text-white/60 leading-relaxed pt-1">
                  Private dining &amp; kamayan feast inquiries welcome Tuesday
                  through Sunday.
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 pb-2 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/55">
          <p className="text-white/60 text-xs">
            &copy; {new Date().getFullYear()} Lasa Kitchen. All rights reserved.
          </p>
          <span>Metro Manila, Philippines</span>
        </div>
      </div>
    </motion.footer>
  );
}
