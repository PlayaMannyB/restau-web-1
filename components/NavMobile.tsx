"use client";

import { useState } from "react";
import Link from "next/link";
import { RiMenu2Line } from "react-icons/ri";
import { IoCloseOutline } from "react-icons/io5";
import { Link as ScrollLink } from "react-scroll";
import BrandLogo from "./BrandLogo";
import { Button } from "./ui/button";
import { navMobileLinks } from "@/data/navMobileLinks";

export interface NavMobileProps {
  containerStyles?: string;
  iconStyles?: string;
  linkStyles?: string;
}

export default function NavMobile({
  containerStyles = "",
  iconStyles = "",
  linkStyles = "",
}: NavMobileProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={containerStyles}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer outline-none border-0 bg-transparent p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-white hover:text-orange-light transition-colors"
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
      >
        <RiMenu2Line className="text-2xl" />
      </button>
      <aside
        className={`${isOpen ? "right-0 pointer-events-auto" : "-right-full pointer-events-none"} bg-black-heavy fixed z-50 w-full p-8 top-0 bottom-0 transition-all duration-300`}
        aria-hidden={!isOpen}
      >
        <div className="flex flex-col items-center justify-between h-full">
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="cursor-pointer text-3xl text-white absolute top-6 left-6 w-11 h-11 rounded-sm bg-green hover:bg-green-hover flex items-center justify-center border-0 transition-colors"
            aria-label="Close navigation menu"
          >
            <IoCloseOutline />
          </button>
          <Link href="/" onClick={() => setIsOpen(false)} className="mt-4 hover:text-white">
            <BrandLogo />
          </Link>
          <div className="flex flex-col gap-y-7 items-center">
            {navMobileLinks.map((link) => (
              <ScrollLink
                key={link.path}
                to={link.path}
                offset={link.offset}
                smooth
                duration={500}
                className="flex items-center gap-x-3 cursor-pointer min-h-[44px] px-4 text-white hover:text-orange transition-colors"
                onClick={() => setIsOpen(false)}
              >
                <div className={iconStyles}>{link.icon}</div>
                <div className={linkStyles}>{link.name}</div>
              </ScrollLink>
            ))}
          </div>
          <ScrollLink
            to="reservation"
            smooth
            offset={-80}
            duration={500}
            onClick={() => setIsOpen(false)}
          >
            <Button variant="orange">Book a table</Button>
          </ScrollLink>
        </div>
      </aside>
    </div>
  );
}
