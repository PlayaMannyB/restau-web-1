"use client";

import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import ReservationForm from "./ReservationForm";

export default function Reservation() {
  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      className="w-full xl:min-h-[920px] xl:bg-reservation xl:bg-cover xl:bg-center xl:bg-no-repeat xl:flex xl:flex-col xl:justify-end xl:items-end"
      id="reservation"
    >
      <motion.div
        variants={fadeIn("up", 0.3)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="bg-black-heavy w-full xl:max-w-[880px] min-h-[540px] p-8 md:p-14 xl:p-16 border-t-4 border-orange xl:border-t-0"
      >
        <p className="text-orange-light text-xs font-semibold uppercase tracking-[0.14em] mb-2">
          Reserve Your Seat
        </p>
        <h2 className="text-white mb-8 capitalize">Book a table</h2>
        <ReservationForm />
      </motion.div>
    </motion.section>
  );
}
