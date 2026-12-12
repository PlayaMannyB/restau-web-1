import type { ReactNode } from "react";

export type FadeDirection = "up" | "down" | "left" | "right";

export type MenuCategory =
  | "Starters"
  | "Breakfast & Pastry"
  | "Mains"
  | "Desserts"
  | "Drinks";

export interface MenuItem {
  id: string;
  img?: string;
  title: string;
  price: string;
  category: MenuCategory;
  description: string;
  ingredients: string[];
  dietary: string[];
  prepTime: string;
  featured?: boolean;
}

export interface NavLinkConfig {
  path: string;
  name: string;
  offset: number;
}

export interface MapMarkerData {
  id: string;
  position: [number, number];
  title: string;
  neighborhood: string;
  address: string;
  hours: string;
  phone: string;
  subtitle: string;
  image: string;
}

export interface NavMobileLinkConfig extends NavLinkConfig {
  icon: ReactNode;
}
