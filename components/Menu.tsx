"use client";

import { useEffect, useMemo, useState } from "react";
import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import Image from "next/image";
import { IoIosArrowRoundForward } from "react-icons/io";
import { X, Clock, UtensilsCrossed, Coffee, ChevronDown } from "lucide-react";
import { Link as ScrollLink } from "react-scroll";
import { menuItems } from "@/data/menu";
import type { MenuCategory, MenuItem } from "@/types";
import { Button } from "./ui/button";

const CATEGORY_LIST: MenuCategory[] = [
  "Starters",
  "Breakfast & Pastry",
  "Mains",
  "Desserts",
  "Drinks",
];

const CATEGORIES: Array<"All" | MenuCategory> = ["All", ...CATEGORY_LIST];

const CATEGORY_NOTES: Record<MenuCategory, string> = {
  Starters: "Small plates crafted for sharing over cold drinks",
  "Breakfast & Pastry": "Morning laminated pastries, sourdough tartines, and skillets",
  Mains: "Wood-fired signatures, slow braises, and coastal seafood",
  Desserts: "Single-origin Davao cacao, ube, and heirloom custards",
  Drinks: "Batangas barako espresso tonics, ube lattes, and zero-proof coolers",
};

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<"All" | MenuCategory>("All");
  const [showFullMenu, setShowFullMenu] = useState(true);
  const [openSections, setOpenSections] = useState<Record<MenuCategory, boolean>>({
    Starters: false,
    "Breakfast & Pastry": false,
    Mains: false,
    Desserts: false,
    Drinks: false,
  });
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDish(null);
      }
    };
    if (selectedDish) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedDish]);

  const handleSelectFilterCategory = (category: "All" | MenuCategory) => {
    setActiveCategory(category);
    if (category !== "All") {
      setOpenSections((prev) => ({ ...prev, [category]: true }));
    }
  };

  const toggleSection = (category: MenuCategory) => {
    setOpenSections((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  const categoryCounts = useMemo(() => {
    const counts: Record<"All" | MenuCategory, number> = {
      All: menuItems.length,
      Starters: 0,
      "Breakfast & Pastry": 0,
      Mains: 0,
      Desserts: 0,
      Drinks: 0,
    };
    for (const item of menuItems) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  // On "All", display the 8 signature featured plates (4x2 desktop grid).
  // When filtered to a specific category, display every photographed dish in that category.
  const photoCards = useMemo(() => {
    if (activeCategory === "All") {
      return menuItems.filter((item) => item.featured && item.img);
    }
    return menuItems.filter((item) => item.category === activeCategory && item.img);
  }, [activeCategory]);

  // Categorized menu sheet groups: either all 5 categories or the selected category.
  const visibleGroups = useMemo(() => {
    const catsToShow =
      activeCategory === "All" ? CATEGORY_LIST : [activeCategory];
    return catsToShow.map((category) => ({
      category,
      note: CATEGORY_NOTES[category],
      items: menuItems.filter((item) => item.category === category),
    }));
  }, [activeCategory]);

  const allVisibleOpen = visibleGroups.every(
    (group) => openSections[group.category]
  );

  const handleToggleAllVisible = () => {
    const nextState = !allVisibleOpen;
    setOpenSections((prev) => {
      const updated = { ...prev };
      for (const group of visibleGroups) {
        updated[group.category] = nextState;
      }
      return updated;
    });
  };

  const filteredTotal =
    activeCategory === "All"
      ? menuItems.length
      : categoryCounts[activeCategory];

  return (
    <section className="w-full relative z-10" id="menu">
      {/* Subtle fading hairline that preserves a seamless full-width canvas between Hero and Menu */}
      <div className="container mx-auto px-4 md:px-8">
        <div
          aria-hidden="true"
          className="h-px w-full bg-gradient-to-r from-transparent via-orange-light/30 to-transparent"
        />
      </div>

      <div className="container mx-auto px-4 md:px-8 pt-14 pb-16 xl:pt-20 xl:pb-28">
        <motion.div
          variants={fadeIn("left", 0.2)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 mb-10"
        >
          <div className="text-center xl:text-left">
            <p className="text-xs uppercase tracking-[0.14em] text-orange-light font-semibold mb-2">
              Seasonal Kitchen &amp; Bar
            </p>
            <h2 className="text-white">Kitchen Menu</h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center xl:justify-end gap-4">
            <div
              className="inline-flex flex-wrap justify-center gap-1 p-1 bg-black-heavy border border-white/15 rounded-sm"
              role="tablist"
              aria-label="Filter menu by category"
            >
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFilterCategory(category)}
                    className={`px-3 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                      isActive
                        ? "bg-orange-light text-black-heavy font-semibold"
                        : "text-white/75 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {category} ({categoryCounts[category]})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowFullMenu((prev) => !prev)}
              className="text-orange-light hover:text-white font-medium text-sm flex items-center gap-1 whitespace-nowrap shrink-0 py-2 px-2 transition-colors tabular-nums"
            >
              <span>
                {showFullMenu
                  ? "Hide menu list"
                  : `View full menu (${filteredTotal})`}
              </span>
              <IoIosArrowRoundForward
                className={`text-2xl transition-transform duration-200 ${
                  showFullMenu ? "rotate-90" : ""
                }`}
              />
            </button>
          </div>
        </motion.div>

        {/* Studio-photographed signature dishes */}
        {photoCards.length > 0 && (
          <motion.div
            variants={fadeIn("up", 0.3)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            className={`grid grid-cols-1 gap-6 md:grid-cols-2 ${
              photoCards.length >= 4 ? "xl:grid-cols-4" : "xl:grid-cols-3"
            }`}
          >
            {photoCards.map((item) => (
              <article
                key={item.id}
                onClick={() => setSelectedDish(item)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedDish(item);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View details for ${item.title}`}
                className="bg-black-heavy border border-white/12 shadow-2xl group cursor-pointer flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:border-orange-light/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-light"
              >
                <div>
                  <div className="overflow-hidden aspect-square bg-black-heavy">
                    {item.img && (
                      <Image
                        src={item.img}
                        width={400}
                        height={400}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                  </div>
                  <div className="pt-5 pb-4 px-5">
                    <div className="text-xs text-white/55 mb-2 flex items-center gap-1.5">
                      <span>{item.category}</span>
                      {item.dietary[0] && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{item.dietary[0]}</span>
                        </>
                      )}
                    </div>
                    <h3 className="font-lora text-lg text-white mb-2 group-hover:text-orange-light transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="pb-5 pt-3 flex items-center justify-between border-t border-white/10 mx-5">
                  <span className="text-lg font-poppins font-semibold text-orange-light tabular-nums">
                    {item.price}
                  </span>
                  <span className="text-xs font-medium text-white/80 group-hover:text-orange-light group-hover:translate-x-0.5 transition-all">
                    Details →
                  </span>
                </div>
              </article>
            ))}
          </motion.div>
        )}

        {/* Complete Categorized Menu Sheet with per-section dropdowns */}
        {showFullMenu && (
          <div className="mt-12 bg-black-heavy/90 border border-white/15 p-6 md:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-white/15">
              <div>
                <h3 className="font-lora text-2xl text-white">
                  Complete Kitchen &amp; Bar Selection
                </h3>
                <p className="text-xs text-white/60 mt-1">
                  Select any section below to expand dishes, then click an item for ingredients &amp; preparation
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="text-xs font-semibold text-orange-light uppercase tracking-wider tabular-nums">
                  {filteredTotal} {filteredTotal === 1 ? "selection" : "selections"}
                </span>
                <button
                  type="button"
                  onClick={handleToggleAllVisible}
                  className="text-xs font-medium px-3 py-1.5 border border-white/20 text-white/85 hover:text-orange-light hover:border-orange-light/60 rounded-sm transition-colors whitespace-nowrap"
                >
                  {allVisibleOpen ? "Collapse all" : "Expand all"}
                </button>
              </div>
            </div>

            <div className="divide-y divide-white/15">
              {visibleGroups.map((group) => {
                const isOpen = openSections[group.category];
                const panelId = `menu-section-${group.category
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, "-")}`;

                return (
                  <div key={group.category} className="py-2 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => toggleSection(group.category)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full py-4 px-2 -mx-2 flex items-center justify-between gap-4 text-left group hover:bg-white/[0.03] rounded-sm transition-colors"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                        <h4 className="font-lora text-xl text-white font-semibold group-hover:text-orange-light transition-colors">
                          {group.category}
                        </h4>
                        <span className="text-xs text-white/55 truncate">
                          {group.note}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-medium text-orange-light tabular-nums">
                          {group.items.length}{" "}
                          {group.items.length === 1 ? "item" : "items"}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-white/75 group-hover:text-orange-light transition-transform duration-200 ${
                            isOpen ? "rotate-180 text-orange-light" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        className="pt-2 pb-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5"
                      >
                        {group.items.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedDish(item)}
                            className="text-left group flex items-start justify-between gap-4 pb-4 border-b border-white/10 hover:border-orange-light/60 transition-colors"
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              {item.img && (
                                <div className="w-14 h-14 shrink-0 overflow-hidden bg-black border border-white/15 mt-0.5">
                                  <Image
                                    src={item.img}
                                    width={80}
                                    height={80}
                                    alt={item.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                                  />
                                </div>
                              )}
                              <div className="min-w-0">
                                <div className="text-xs text-white/55 mb-1">
                                  {item.dietary.join(" · ")}
                                </div>
                                <h5 className="font-lora text-base md:text-lg font-semibold text-white group-hover:text-orange-light transition-colors">
                                  {item.title}
                                </h5>
                                <p className="text-xs text-white/65 mt-1 leading-relaxed line-clamp-2">
                                  {item.description}
                                </p>
                              </div>
                            </div>
                            <span className="text-base font-semibold text-orange-light tabular-nums shrink-0 pt-1">
                              {item.price}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Dish Detail Modal */}
      {selectedDish && (
        <div
          className="fixed inset-0 z-50 bg-black-heavy/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedDish(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <div
            className="bg-white max-w-2xl w-full rounded-sm shadow-2xl border border-outline overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="bg-black-heavy relative min-h-[240px] flex items-center justify-center">
                {selectedDish.img ? (
                  <Image
                    src={selectedDish.img}
                    width={500}
                    height={500}
                    alt={selectedDish.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-8 text-center text-white/85 flex flex-col items-center gap-3">
                    {selectedDish.category === "Drinks" ? (
                      <Coffee className="w-10 h-10 text-orange-light" />
                    ) : (
                      <UtensilsCrossed className="w-10 h-10 text-orange-light" />
                    )}
                    <span className="font-lora text-xl">{selectedDish.category}</span>
                    <span className="text-xs text-white/60">
                      {selectedDish.category === "Drinks"
                        ? "Crafted fresh to order at the Lasa bar"
                        : "Prepared to order from our regional larder"}
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 md:p-8 flex flex-col justify-between relative">
                <button
                  type="button"
                  onClick={() => setSelectedDish(null)}
                  aria-label="Close dish details"
                  className="absolute top-4 right-4 w-9 h-9 rounded-sm flex items-center justify-center text-black/60 hover:text-black hover:bg-black/5 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div>
                  <div className="text-xs text-grey mb-2 pr-8">
                    {selectedDish.category}
                    {selectedDish.dietary.length > 0 && (
                      <span> · {selectedDish.dietary.join(" · ")}</span>
                    )}
                  </div>
                  <h3
                    id="dish-modal-title"
                    className="font-lora text-2xl text-black mb-2"
                  >
                    {selectedDish.title}
                  </h3>
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xl font-semibold text-orange tabular-nums">
                      {selectedDish.price}
                    </span>
                    <span className="text-xs text-grey inline-flex items-center gap-1 tabular-nums">
                      <Clock className="w-3.5 h-3.5" />
                      {selectedDish.prepTime}
                    </span>
                  </div>
                  <p className="text-sm text-black/75 leading-relaxed mb-5">
                    {selectedDish.description}
                  </p>
                  <div className="border-t border-outline pt-4 mb-6">
                    <p className="text-xs font-semibold uppercase tracking-wider text-black mb-2">
                      Key Ingredients
                    </p>
                    <ul className="grid grid-cols-1 gap-1.5 text-xs text-black/75">
                      {selectedDish.ingredients.map((ing) => (
                        <li key={ing}>· {ing}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <ScrollLink
                  to="reservation"
                  smooth
                  offset={-80}
                  duration={500}
                  onClick={() => setSelectedDish(null)}
                  className="block"
                >
                  <Button variant="orange" className="w-full">
                    Book a table for this dish
                  </Button>
                </ScrollLink>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
