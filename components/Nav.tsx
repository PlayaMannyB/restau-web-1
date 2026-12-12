"use client";

import { Link } from "react-scroll";
import { navLinks } from "@/data/navLinks";

export interface NavProps {
  containerStyles?: string;
  linkStyles?: string;
}

export default function Nav({ containerStyles = "", linkStyles = "" }: NavProps) {
  return (
    <nav className={containerStyles} aria-label="Primary navigation">
      {navLinks.map((link) => (
        <Link
          key={link.path}
          to={link.path}
          spy
          smooth
          offset={link.offset}
          duration={500}
          className={`whitespace-nowrap shrink-0 text-sm font-medium tracking-wide border-b-2 border-transparent hover:border-orange-light hover:text-orange-light pb-1 transition-all duration-200 ${linkStyles}`}
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
}
