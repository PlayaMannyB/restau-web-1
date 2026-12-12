"use client";

import { useEffect, useState } from "react";
import { fadeIn } from "@/lib/variants";
import { motion } from "framer-motion";
import Image from "next/image";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { Icon } from "leaflet";
import { MapPin, Clock, Phone } from "lucide-react";
import "leaflet/dist/leaflet.css";
import { mapMarkers } from "@/data/mapMarkers";
import { useBranch } from "./BranchContext";

const customIcon = new Icon({
  iconUrl: "/pin-solid.svg",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -34],
});

function MapFlyController({ position }: { position: [number, number] }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(position, 13, { duration: 0.85 });
  }, [map, position]);

  return null;
}

export default function Map() {
  const { selectedBranchId, setSelectedBranchId } = useBranch();
  const [activePosition, setActivePosition] = useState<[number, number]>(
    mapMarkers[0].position
  );

  const handleSelectBranch = (id: string, position: [number, number]) => {
    setSelectedBranchId(id);
    setActivePosition(position);
  };

  const handleBookBranch = (id: string) => {
    setSelectedBranchId(id);
    const el = document.getElementById("reservation");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <motion.section
      variants={fadeIn("up", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      id="contact"
      className="relative xl:after:pointer-events-none xl:after:w-full xl:after:h-[180px] xl:after:bg-gradient-to-b xl:after:from-white xl:after:via-white/75 xl:after:to-transparent xl:after:absolute xl:after:top-0 xl:after:left-0 xl:after:z-20"
    >
      {/* Floating Branch Quick-Switcher Bar */}
      <div className="bg-white xl:bg-transparent px-4 py-6 xl:py-0 xl:absolute xl:top-6 xl:left-0 xl:right-0 z-30">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/95 backdrop-blur-sm border border-outline shadow-md px-5 py-4 rounded-sm">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-green font-semibold">
              Find Us in Metro Manila
            </p>
            <h2 className="font-lora text-xl md:text-2xl text-black">
              Three Neighborhood Kitchens
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-1.5 p-1 bg-cream border border-outline rounded-sm"
            role="group"
            aria-label="Select kitchen branch on map"
          >
            {mapMarkers.map((branch) => {
              const isSelected = selectedBranchId === branch.id;
              return (
                <button
                  key={branch.id}
                  type="button"
                  onClick={() => handleSelectBranch(branch.id, branch.position)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? "bg-black text-white"
                      : "text-black/75 hover:text-black hover:bg-black/5"
                  }`}
                >
                  {branch.neighborhood}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <MapContainer
        center={[14.575, 121.036]}
        zoom={12}
        className="h-[380px] md:h-[520px] xl:h-[760px] w-full z-10"
        zoomControl
        scrollWheelZoom={false}
      >
        <MapFlyController position={activePosition} />
        <TileLayer
          attribution={
            process.env.NEXT_PUBLIC_MAPTILER_KEY
              ? '&copy; <a href="https://www.maptiler.com/copyright/">MapTiler</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              : '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          }
          url={
            process.env.NEXT_PUBLIC_MAPTILER_KEY
              ? `https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key=${process.env.NEXT_PUBLIC_MAPTILER_KEY}`
              : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          }
        />
        {mapMarkers.map((marker) => (
          <Marker
            key={marker.id}
            position={marker.position}
            icon={customIcon}
            eventHandlers={{
              click: () => setSelectedBranchId(marker.id),
            }}
          >
            <Popup maxWidth={340}>
              <div className="flex flex-col gap-3 min-w-[240px]">
                <div className="flex gap-3 items-start">
                  <div className="flex-1">
                    <span className="text-[11px] uppercase tracking-wider text-green font-semibold block">
                      {marker.neighborhood}
                    </span>
                    <h3 className="font-lora text-base font-bold text-black m-0">
                      {marker.title}
                    </h3>
                    <p className="text-xs text-black/70 leading-snug mt-1 mb-0">
                      {marker.subtitle}
                    </p>
                  </div>
                  <div className="w-[76px] h-[76px] shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={marker.image}
                      width={130}
                      height={160}
                      alt={marker.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="border-t border-outline pt-2.5 space-y-1 text-xs text-black/80">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-orange shrink-0" />
                    <span>{marker.address}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-orange shrink-0" />
                    <span>{marker.hours}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-orange shrink-0" />
                    <span className="tabular-nums">{marker.phone}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleBookBranch(marker.id)}
                  className="w-full py-2 px-3 bg-orange hover:bg-orange-hover text-white text-xs font-semibold rounded-sm transition-colors"
                >
                  Book this location
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </motion.section>
  );
}
