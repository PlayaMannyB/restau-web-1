import { RiHomeFill } from "react-icons/ri";
import { BiSolidFoodMenu } from "react-icons/bi";
import { FaUsers, FaMapMarkerAlt } from "react-icons/fa";
import type { NavMobileLinkConfig } from "@/types";

export const navMobileLinks: NavMobileLinkConfig[] = [
  { icon: <RiHomeFill />, path: "home", name: "Home", offset: 0 },
  { icon: <BiSolidFoodMenu />, path: "menu", name: "Menu", offset: -60 },
  { icon: <FaUsers />, path: "about", name: "About", offset: -80 },
  { icon: <FaMapMarkerAlt />, path: "contact", name: "Locations", offset: -60 },
];
