"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Link as ScrollLink } from "react-scroll";
import BrandLogo from "./BrandLogo";
import Nav from "./Nav";
import NavMobile from "./NavMobile";
import { Button } from "./ui/button";

export default function Header() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setActive(window.scrollY > 80);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`${
        active
          ? "bg-black-heavy/95 backdrop-blur-md py-3.5 shadow-lg border-b border-white/10"
          : "bg-transparent py-6 xl:py-7"
      } fixed top-0 left-0 right-0 z-50 transition-all duration-200`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between gap-8">
          <Link href="/" className="shrink-0 hover:text-white" aria-label="Lasa Kitchen Home">
            <BrandLogo />
          </Link>

          <Nav containerStyles="hidden xl:flex items-center gap-x-10 text-white" />

          <div className="flex items-center gap-4 shrink-0">
            <ScrollLink to="reservation" smooth offset={-80} duration={500}>
              <Button variant="orange" size="sm">
                Book a table
              </Button>
            </ScrollLink>
            <NavMobile
              containerStyles="xl:hidden"
              iconStyles="text-xl"
              linkStyles="text-base font-medium tracking-wide"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
